# 🩸 LifeLink – Blood Donation App

### Connecting Blood Donors with People in Need

LifeLink is a mobile-based blood donation application developed using Flutter and Firebase. It aims to connect blood donors with patients who require blood during medical emergencies.

Finding suitable blood donors during emergencies can be difficult and time-consuming. LifeLink provides a centralized platform where users can register, create profiles, search for available donors based on blood group and location, and raise emergency blood requests.

The application also provides request response management, donation history tracking, and an admin dashboard to monitor overall system activity.

The primary goal of LifeLink is to make blood donation coordination faster, easier, and more accessible.

---

## 🎯 Problem Statement

During medical emergencies, patients and hospitals often struggle to find suitable blood donors quickly.

Traditional methods such as phone calls and personal contacts are time-consuming and unreliable.

LifeLink addresses this problem by providing a centralized digital platform that connects donors and patients, manages donor availability, and enables emergency blood requests.

---

## ✨ Key Features

### 1. User Authentication
- User registration and login.
- Email and password-based authentication.
- Secure authentication using Firebase Authentication.

### 2. User Profile Management
Users can create and manage their profiles with:
- Full name
- Mobile number
- Blood group
- Location
- Blood donation availability status

### 3. Blood Donor Discovery
- View available blood donors.
- Identify donors based on blood group.
- View donor location information.
- Display users who have enabled their donation availability.

### 4. Emergency Blood Requests
Users can raise emergency blood requests by providing:
- Patient name
- Required blood group
- Urgency level
- Hospital name
- Location
- Contact number
- Additional notes

Urgency levels:
- Critical
- Urgent
- Normal

### 5. Request Response Management
- View emergency blood requests.
- Accept blood requests.
- Contact requesters directly through phone calls.
- Facilitate communication between donors and patients.

### 6. Donation History
- View previous donation records.
- Track donation contributions.
- Maintain historical donation information.

### 7. Admin Dashboard
The admin dashboard provides:
- Total registered users.
- Number of donors.
- Active users.
- Total emergency requests.
- User and request monitoring.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Flutter | Cross-platform mobile application development |
| Dart | Programming language |
| Firebase Authentication | User registration and login |
| Cloud Firestore | Cloud database and real-time data storage |
| Firebase | Backend services |
| Flutter Material UI | User interface design |
| Location Services | Accessing and managing user location |
| Android Studio | Development and testing |
| Visual Studio Code | Code editing |

### Frontend
**Flutter (Dart)**

Flutter is used to develop the mobile application's user interface and application functionality. Its widget-based architecture helps create responsive and reusable UI components.

### Backend
**Firebase**

Firebase provides backend services, including authentication, cloud data storage, and real-time data synchronization.

### Database
**Cloud Firestore**

Cloud Firestore is used to store and retrieve user profiles, donor information, emergency requests, and donation history.

---

## 🏗️ System Architecture

LifeLink follows a Client–Server Architecture.

The Flutter mobile application acts as the client, while Firebase acts as the centralized backend and cloud database.

### Architecture Flow

```text
        USER
          |
          v
   FLUTTER MOBILE APP
          |
          v
    APPLICATION LOGIC
          |
          v
   FIREBASE SERVICES
          |
          v
     CLOUD FIRESTORE
          |
          v
   ADMIN DASHBOARD
```

### Architecture Components

**1. Presentation Layer**
- Login and signup screens
- Home screen
- Profile screen
- Emergency request screen
- Response screen
- History screen
- Admin dashboard

**2. Application Logic Layer**
- Authentication handling
- Profile management
- Donor availability management
- Blood donor discovery
- Emergency request processing
- Request response handling
- Donation history management

**3. Database Layer**
- Firebase Authentication
- Cloud Firestore
- User data storage
- Emergency request storage
- Donation history storage

---

## 🗄️ Database Design

**Database:** Firebase Cloud Firestore

The application uses three main logical collections.

### 1. Users Collection

Stores registered user and donor information.

| Field | Data Type | Description |
|---|---|---|
| userId | String | Unique user identifier |
| name | String | User's full name |
| phone | String | Mobile number |
| bloodGroup | String | User's blood group |
| location | String | User's location |
| available | Boolean | Donor availability status |

### 2. Requests Collection

Stores emergency blood request information.

| Field | Data Type | Description |
|---|---|---|
| requestId | String | Unique request identifier |
| patientName | String | Patient's name |
| bloodGroup | String | Required blood group |
| urgency | String | Emergency priority |
| hospital | String | Hospital name |
| contact | String | Contact information |

### 3. History Collection

Stores previous donation records.

| Field | Data Type | Description |
|---|---|---|
| historyId | String | Unique history identifier |
| donorName | String | Donor's name |
| date | String | Donation date |
| bloodGroup | String | Blood group donated |

---

## 📂 Application Modules

| Module | Description |
|---|---|
| Authentication Module | Handles user registration and login |
| Profile Module | Creates and manages user and donor profiles |
| Donor Module | Displays available blood donors |
| Emergency Request Module | Allows users to submit emergency blood requests |
| Response Module | Enables users to accept or contact requesters |
| History Module | Maintains donation and request history |
| Admin Module | Provides an overview of users, donors, and requests |

### Application Workflow

1. A new user registers using email and password.
2. The user logs into the application.
3. The user creates or updates their profile.
4. Donors enable their donation availability.
5. Users view available blood donors.
6. Patients or their family members submit emergency blood requests.
7. Other users view requests and respond by accepting or contacting the requester.
8. Donation and request activities can be tracked through the history section.
9. Administrators monitor application activity through the dashboard.

---

## 📱 User Interface Screens

The application includes the following screens:

| Screen | Functionality |
|---|---|
| Login Page | Existing user authentication |
| Signup Page | New user registration |
| Profile Page | Personal and donor information management |
| Home Screen | Blood groups and available donor listing |
| Emergency Request Screen | Submission of emergency blood requests |
| Response Screen | Viewing and responding to requests |
| History Page | Viewing previous donation records |
| Admin Dashboard | Monitoring application statistics and users |

### UI Design

The application uses a red and white color theme to represent blood donation and healthcare.

The interface is designed to provide:
- Simple navigation.
- Easy access to emergency requests.
- Clear display of donor information.
- User-friendly forms.
- Organized information presentation.

---

## ⚙️ System Requirements

### Hardware Requirements
- Android smartphone.
- Minimum 4 GB RAM.
- Internet connectivity.
- GPS support for location functionality.

### Software Requirements

| Requirement | Specification |
|---|---|
| Operating System | Android 8.0 or above |
| Programming Language | Dart |
| Framework | Flutter |
| Database | Firebase / Cloud Firestore |
| Authentication | Firebase Authentication |
| IDE | Android Studio / Visual Studio Code |

---

## 🚀 Installation and Setup

Follow these steps to set up the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/LifeLink.git
```

### Step 2: Navigate to the Project Directory

```bash
cd LifeLink
```

### Step 3: Install Flutter Dependencies

```bash
flutter pub get
```

### Step 4: Configure Firebase

1. Create a project in the Firebase Console.
2. Register your Android application with Firebase.
3. Enable Firebase Authentication.
4. Configure Email/Password sign-in.
5. Set up Cloud Firestore.
6. Configure Firebase in the Flutter project.
7. Add the required Firebase configuration files.

For FlutterFire CLI-based configuration:

```bash
dart pub global activate flutterfire_cli
flutterfire configure
```

### Step 5: Run the Application

Connect an Android device or start an emulator.

```bash
flutter run
```

**Note:** Firebase configuration and credentials must be supplied by the developer. Do not upload private credentials or sensitive configuration files to a public repository.

---

## 🧪 Testing

The application was tested with different inputs to verify the functionality of its major modules.

### Test Cases

| Test Case | Input | Expected Result | Status |
|---|---|---|---|
| User Login | Valid email and password | Successful login | Pass |
| User Signup | New user details | Account created | Pass |
| Profile Update | User details | Profile updated | Pass |
| Donor Availability | Availability ON/OFF | Donor visibility updated | Pass |
| View Donors | Select blood group | Available donors displayed | Pass |
| Emergency Request | Patient details | Request submitted | Pass |
| Request Response | Accept / Call option | User can respond or contact | Pass |
| View History | Open history page | Past records displayed | Pass |

### Testing Summary

All documented test cases were executed successfully, and the application produced the expected results under normal usage conditions.

---

## 📊 Results and Performance

The LifeLink application was successfully developed and tested.

The major functionalities, including user authentication, profile management, donor listing, emergency request submission, and response handling, were working as expected during testing.

### Performance Observations

- Quick response to user actions and requests.
- Real-time data updates using Firebase.
- Smooth performance under normal usage conditions.
- Efficient donor discovery and request management.
- Performance may depend on internet connectivity.

---

## ⚠️ Limitations

- Requires an active internet connection.
- Depends on users updating their donor availability.
- Location accuracy may vary.
- Donor availability information may not always reflect the actual situation.
- Successful donor coordination depends on user responses.

---

## 🔮 Future Enhancements

Potential improvements for future versions of LifeLink include:

- Push notifications for emergency blood requests.
- Advanced location-based donor search.
- Google Maps integration for donor location visualization.
- In-app messaging between donors and patients.
- Donor eligibility and donation interval tracking.
- Improved request status tracking.
- Advanced analytics for administrators.
- Additional verification mechanisms for donors.
- Improved privacy controls for personal information.

---

## 🎓 Learning Outcomes

Through the development of LifeLink, practical knowledge was gained in:

- Mobile application development using Flutter.
- Programming with Dart.
- Firebase Authentication integration.
- Cloud Firestore database integration.
- Real-time cloud data management.
- Designing user-friendly mobile interfaces.
- Implementing modular application architecture.
- Handling emergency request workflows.
- Testing and debugging mobile applications.

---

## 👨‍💻 Project Information

| Detail | Information |
|---|---|
| Project Name | LifeLink – Blood Donation App |
| Developer | Srirama Yaswanth |
| Roll Number | 424179 |
| Institution | National Institute of Technology, Andhra Pradesh |
| Course | Mobile Application Development Lab |
| Course Code | CS2422 |
| Platform | Android |
| Framework | Flutter |
| Programming Language | Dart |
| Backend | Firebase |
| Database | Cloud Firestore |

---

## ❤️ Project Vision

LifeLink aims to make blood donation coordination easier by bringing donors and people in need onto a single digital platform.

Every second matters during a medical emergency. By simplifying donor discovery and emergency communication, LifeLink aims to contribute towards a faster and more accessible blood donation network.

**Donate Blood. Save Lives. Stay Connected.**

---

## 📄 License

This project was developed as part of an academic Mobile Application Development Lab project.

A license has not been specified yet. If you intend to distribute the source code publicly, consider adding an appropriate open-source license.

---

<p align="center">

**Made with ❤️ using Flutter and Firebase**

*LifeLink – Connecting Lives Through Blood Donation*

</p>
