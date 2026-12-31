// EDIT THIS FILE to change email, roles, skills and projects.
const EMAIL = "makwana.mayur.official@gmail.com";
const ROLES = [
  "building deep learning models",
  "deploying apps with Streamlit",
  "analyzing data",
  "training machine learning models",
  "creating Power BI dashboards",
  "writing SQL queries",
  "cleaning and preparing data",
  "building image classification apps",
  "turning ML ideas into web apps"
];

// [icon (emoji or image path), name]
const SKILLS = [
  ["assets/logos/python.svg", "Python"],
  ["assets/logos/sql.svg", "SQL"],
  ["📗", "Excel"],
  ["📊", "Power BI"],
  ["➗", "Maths for AI"],
  ["🧹", "Data preprocessing"],
  ["🛠️", "Feature engineering"],
  ["🎯", "Supervised learning"],
  ["🧩", "Unsupervised learning"],
  ["🧠", "Deep learning"],
  ["🔗", "FNN"],
  ["🖼️", "CNN"],
  ["assets/logos/opencv.svg", "OpenCV"]
];

// tags for filter buttons: python ml dl sql bi data
const PROJECTS = [
  {
    n: "CIFAR-10 Image Classifier",
    d: "Deep learning project that sorts colour images into 10 classes. Compares a CNN built from scratch, data augmentation and MobileNetV2 transfer learning. Best result in the README: 88.67% with fine-tuned MobileNetV2.",
    t: "Python, Deep learning, CNN, TensorFlow, Keras, Streamlit",
    tags: "python ml dl",
    image: "assets/projects/cifar10.jpg",
    icon: "\ud83e\udde0",
    l: "https://cifar10-image-classifier-by-mm.streamlit.app/",
    g: "https://github.com/mayurofficial-tech/CIFAR-10-Image-Classifier-",
    v: "https://youtu.be/arPJvPL5wTs",
    c: String.raw`base_model = keras.applications.MobileNetV2(
    input_shape= (96,96,3),
    include_top = False,
    weights="imagenet"
)

base_model.trainable=False
print("total layers: ",len(base_model.layers))
# Build feature extraction model

inputs = keras.Input(shape=(96,96,3))

x = base_model(inputs,training=False)

x=keras.layers.GlobalAveragePooling2D()(x)

x= keras.layers.Dense(
    128,
    activation="relu"
)(x)`
  },
  {
    n: "Risk Alert Classifier",
    d: "Predicts whether a banking customer is low or high risk, with a focus on missing as few high-risk cases as possible. Built as an educational project with a Streamlit app.",
    t: "Python, scikit-learn, imbalanced-learn, Streamlit",
    tags: "python ml",
    image: "",
    icon: "🛡️",
    l: "https://risk-alert-classifier-by-master.streamlit.app/",
    g: "https://github.com/mayurofficial-tech/Risk-Alert-Classifier",
    v: "https://drive.google.com/file/d/16GbdUE1tJ5E10fvuWhKMAEFd14VIcgdI/view?usp=drive_link",
    c: String.raw`from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline 
from sklearn.impute import KNNImputer,SimpleImputer
from sklearn.preprocessing import StandardScaler,OneHotEncoder
from sklearn.base import clone

from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import (
    accuracy_score,precision_score,recall_score,f1_score,
    confusion_matrix,classification_report,
    roc_auc_score,roc_curve,`
  },
  {
    n: "Smart Outcome Predictor",
    d: "One app with two modes, classification and regression, each with its own workflow and saved best model.",
    t: "Python, scikit-learn, XGBoost, Streamlit",
    tags: "python ml",
    image: "",
    icon: "🎮",
    l: "https://smart-outcome-predictor-by-master.streamlit.app",
    g: "https://github.com/mayurofficial-tech/Smart-Outcome-Predictor",
    v: "https://drive.google.com/file/d/1WjPMOBBYYToDWYNveWg_PDp2zzRO7JGP/view?usp=drive_link",
    c: String.raw`num_pipe = Pipeline([
    ("imputer",SimpleImputer(strategy="median")),
    ("scaler",StandardScaler())
])

cat_pipe = Pipeline([
    ("imputer",SimpleImputer(strategy="most_frequent")),
    ("encoder",OneHotEncoder(handle_unknown="ignore"))
])

# Combined preprocessing
preprocessor = ColumnTransformer([
    ("num",num_pipe,num_col),
    ("cat",cat_pipe,cat_col)`
  },
  {
    n: "Mall Customer Segmentation",
    d: "Groups mall customers by income and spending score using unsupervised learning, and compares clustering methods with silhouette scores.",
    t: "Python, pandas, scikit-learn, SciPy",
    tags: "python ml data",
    image: "assets/projects/mall-segmentation.jpg",
    icon: "🧩",
    l: "",
    g: "https://github.com/mayurofficial-tech/Mall-Customer-Segmentation",
    v: "https://drive.google.com/file/d/14tybtuXWd684znLol7WF5cOGsT7aFq6C/view?usp=drive_link",
    c: String.raw`# 3.1 Elbow Method
k_range = list(range(1,11))
inertias = [KMeans(n_clusters=k,random_state=R_S,n_init=10).fit(df_2f).inertia_ for k in k_range]
elbow=KneeLocator(k_range,inertias,curve="convex",direction="decreasing").elbow

plt.figure(figsize=(8,5))
plt.plot(k_range,inertias,marker="o",color=RED,linewidth=2,label="Inertia")
plt.axvline(elbow,color='black',linestyle='--',label=f"Elbow at k = {elbow}")
plt.scatter([elbow],[inertias[elbow-1]],s=200,facecolors='none',edgecolors='black',linewidths=2)
plt.title("Elbow Method - Optimal k for K-Means")
plt.xlabel("Number of clusters(k)")
plt.ylabel("Inertia (Within-cluster sum of Squares)")
plt.xticks(k_range)
plt.legend()`
  },
  {
    n: "Airbnb Power BI Dashboard",
    d: "A dashboard on Airbnb performance across major cities: listings, hosts, reviews, pricing, ratings and seasonal trends.",
    t: "Power BI",
    tags: "bi",
    image: "assets/projects/airbnb.jpg",
    icon: "📊",
    l: "",
    g: "https://github.com/mayurofficial-tech/Airbnb-PowerBI-Dashboard",
    v: "https://drive.google.com/drive/folders/1ny4cMeBmXhLGHxn75dATC7QhMGHpc5QL?usp=drive_link",
    c: String.raw``
  },
  {
    n: "EdTech Learning Analysis",
    d: "Analyses student performance, placements, attendance, revenue and dropouts for an EdTech platform.",
    t: "Python, SQL, Power BI",
    tags: "python sql bi",
    image: "assets/projects/edtech.jpg",
    icon: "🎓",
    l: "",
    g: "https://github.com/mayurofficial-tech/EdTech-Student-Learning-Analysis",
    v: "",
    c: String.raw`CREATE TABLE students_data (
Student_ID INT,
Enrollment_Date DATE,
Region VARCHAR(50),
City VARCHAR(50),
Course_Name VARCHAR(100),
Learning_Mode VARCHAR(20),
Fees_Paid FLOAT,
Attendance_Percent FLOAT,
Course_Status VARCHAR(20),
Placement_Status VARCHAR(20)
);

drop table students_data;`
  },
  {
    n: "Student Management System",
    d: "A relational database for students, courses and instructors, with joins, subqueries, window functions and CASE expressions.",
    t: "SQL",
    tags: "sql",
    image: "",
    icon: "🗄️",
    l: "",
    g: "https://github.com/mayurofficial-tech/Student-Management-System-SQL",
    v: "",
    c: String.raw`-- q10 INNER JOIN students → courses
select concat_ws(' ',s.firstname,s.lastname) as student_name,c.coursename 
from students s 
join enrollments e on s.studentid=e.studentid
join courses c on e.courseid=c.courseid;

-- q11 LEFT JOIN all students even if not enrolled
select concat_ws(' ',s.firstname,s.lastname) as student_name,c.coursename 
from students s 
left join enrollments e on s.studentid=e.studentid
left join courses c on e.courseid=c.courseid;

-- q12 Courses with more than 10 students
select concat_ws(' ',s.firstname,s.lastname) as student_name,c.coursename 
from students s 
join enrollments e on s.studentid=e.studentid`
  },
  {
    n: "Data Cleanser",
    d: "Cleans a healthcare patient dataset with missing values, duplicate records and outliers so it is ready for analysis.",
    t: "Python, pandas, NumPy, scikit-learn",
    tags: "python data",
    image: "",
    icon: "🧹",
    l: "",
    g: "https://github.com/mayurofficial-tech/Data-Cleanser",
    v: "https://drive.google.com/file/d/1WTzt21a59AQPrQ0SNECbcdCrHaXNvWvP/view?usp=drive_link",
    c: String.raw`for column in outlier_columns:

    Q1 = df_IQR[column].quantile(0.25)
    Q3 = df_IQR[column].quantile(0.75)

    IQR = Q3 -  Q1
    
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR

    column_mask = (
        (df_IQR[column] < lower_bound) |
        (df_IQR[column] > upper_bound)
    )

    iqr_outlier_mask = (iqr_outlier_mask | column_mask)`
  }
];
