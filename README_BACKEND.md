# Backend Migration Guide: Moving to Firebase

Currently, the application uses `localStorage` to simulate a database. This means data is only saved on your specific browser/device. To make the data accessible from anywhere and by anyone (real-time), follow these steps to connect Firebase.

## Step 1: Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project** and follow the setup steps.
3. Once created, go to **Project Settings** (gear icon) > **General**.
4. Scroll down to "Your apps" and click the **Web** icon (</>).
5. Register the app (e.g., "My Portfolio").
6. You will see a `firebaseConfig` object. Copy the values.

## Step 2: Configure the Code
1. Open `src/utils/firebase.js`.
2. Replace the placeholder values in `firebaseConfig` with your actual keys from Step 1.

## Step 3: Enable Firebase Services
1. **Authentication:**
   - Go to **Build** > **Authentication** > **Get Started**.
   - Enable **Email/Password** and **Google** (optional) sign-in providers.
2. **Firestore Database:**
   - Go to **Build** > **Firestore Database** > **Create Database**.
   - Start in **Test Mode** (for development) or **Production Mode** (set rules later).
3. **Storage (for images):**
   - Go to **Build** > **Storage** > **Get Started**.
   - Start in **Test Mode**.

## Step 4: Install Firebase SDK
Run the following command in your terminal:
```bash
npm install firebase
```

## Step 5: Update Component Logic (Migration)

You will need to replace `localStorage` calls with Firebase functions in your components.

### Example: Authentication (`src/components/Authentication/index.js`)

**Current (LocalStorage):**
```javascript
localStorage.setItem('currentUser', JSON.stringify(newUser));
```

**New (Firebase):**
```javascript
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../utils/firebase";
import { doc, setDoc } from "firebase/firestore";

// Sign Up
const handleSignUp = async (e) => {
  e.preventDefault();
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Save extra user details to Firestore
    await setDoc(doc(db, "users", user.uid), {
      name: name,
      role: role,
      email: email,
      // ... other fields
    });
    
    navigate('/user/dashboard');
  } catch (error) {
    alert(error.message);
  }
}
```

### Example: Fetching Data (`src/components/AdminDashboard/index.js`)

**Current (LocalStorage):**
```javascript
const storedProjects = localStorage.getItem('portfolio_projects');
if (storedProjects) setProjects(JSON.parse(storedProjects));
```

**New (Firebase):**
```javascript
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../utils/firebase";

useEffect(() => {
  const fetchProjects = async () => {
    const querySnapshot = await getDocs(collection(db, "projects"));
    const projectsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setProjects(projectsList);
  };
  fetchProjects();
}, []);
```

## Summary
The migration involves replacing `localStorage.getItem` with `getDocs` (Firestore) and `localStorage.setItem` with `setDoc/addDoc`. Authentication replaces simple checks with `firebase/auth` methods.
