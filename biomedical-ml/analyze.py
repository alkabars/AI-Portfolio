"""Educational benchmark: robustness of breast cytology classifiers to missing measurements."""
import json
from pathlib import Path
import numpy as np
import sklearn
from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, balanced_accuracy_score, confusion_matrix, brier_score_loss
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

SEED = 42

def run():
    data = load_breast_cancer()
    X = data.data.copy()
    y = (data.target == 0).astype(int) # malignant is positive
    assert X.shape == (569, 30) and np.isfinite(X).all()
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=SEED)
    models = {
        'majority': DummyClassifier(strategy='prior'),
        'logistic': make_pipeline(SimpleImputer(strategy='median'), StandardScaler(), LogisticRegression(max_iter=2000, random_state=SEED)),
        'random_forest': make_pipeline(SimpleImputer(strategy='median'), RandomForestClassifier(n_estimators=50, random_state=SEED, n_jobs=1)),
    }
    def metrics(p):
        pred = (p >= .5).astype(int)
        tn, fp, fn, tp = confusion_matrix(y, pred, labels=[0, 1]).ravel()
        return dict(auroc=round(roc_auc_score(y,p),4), balanced_accuracy=round(balanced_accuracy_score(y,pred),4), sensitivity=round(tp/(tp+fn),4), specificity=round(tn/(tn+fp),4), brier=round(brier_score_loss(y,p),4), confusion_matrix=[[int(tn),int(fp)],[int(fn),int(tp)]])
    results = {'dataset': {'samples': len(y), 'features': X.shape[1], 'malignant': int(y.sum()), 'benign': int((1-y).sum())}, 'seed': SEED, 'sklearn': sklearn.__version__, 'complete': {}, 'missingness': {}}
    for name, model in models.items():
        p = cross_val_predict(model, X, y, cv=cv, method='predict_proba')[:,1]
        results['complete'][name] = metrics(p)
    # Identical random masks across models, applied only to held-out rows.
    # Each model is fit once per fold on complete training data; median imputation is training-only.
    fractions=(.1,.3,.5)
    masks={(f,r): np.where(np.random.default_rng(SEED+r).random(X.shape)<f, np.nan, X) for f in fractions for r in range(5)}
    for name in ('logistic','random_forest'):
        predictions={key:np.empty(len(y)) for key in masks}
        for train,test in cv.split(X,y):
            model=models[name]; model.fit(X[train],y[train])
            for key,masked in masks.items():
                predictions[key][test]=model.predict_proba(masked[test])[:,1]
        for fraction in fractions:
            v=[roc_auc_score(y,predictions[fraction,r]) for r in range(5)]
            results['missingness'].setdefault(str(fraction),{})[name]={'mean_auroc':round(float(np.mean(v)),4),'min_auroc':round(float(np.min(v)),4),'max_auroc':round(float(np.max(v)),4)}
    return results

if __name__ == '__main__':
    output=Path(__file__).parent/'results.json'
    output.write_text(json.dumps(run(), indent=2)+'\n')
    print(output.read_text())
