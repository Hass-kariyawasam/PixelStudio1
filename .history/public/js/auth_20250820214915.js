// auth.js - Comprehensive authentication handling
document.addEventListener('DOMContentLoaded', function() {
  // Check if Firebase is initialized
  if (typeof firebase === 'undefined') {
    console.error('Firebase is not initialized');
    return;
  }
  
  const auth = firebase.auth();
  const db = firebase.firestore();
  
  // Auth state observer
  auth.onAuthStateChanged(user => {
    if (user) {
      // User is signed in
      console.log('User signed in:', user.email);
      
      // Update UI for logged-in state
      updateUIForLoggedInUser(user);
      
      // Check if user data exists in Firestore, if not create it
      checkAndCreateUserData(user);
    } else {
      // User is signed out
      console.log('User signed out');
      
      // Update UI for logged-out state
      updateUIForLoggedOutUser();
    }
  });
  
  // Function to update UI for logged-in user
  function updateUIForLoggedInUser(user) {
    // Show logged-in elements, hide logged-out elements
    const loggedOutElements = document.querySelectorAll('.logged-out');
    const loggedInElements = document.querySelectorAll('.logged-in');
    
    loggedOutElements.forEach(element => {
      element.style.display = 'none';
    });
    
    loggedInElements.forEach(element => {
      element.style.display = 'block';
    });
    
    // Update user profile information
    const userProfileName = document.getElementById('userProfileName');
    const userProfileEmail = document.getElementById('userProfileEmail');
    const userProfileImage = document.getElementById('userProfileImage');
    
    if (userProfileName) userProfileName.textContent = user.displayName || 'User';
    if (userProfileEmail) userProfileEmail.textContent = user.email;
    
    // Load user data from Firestore
    db.collection('users').doc(user.uid).get().then(doc => {
      if (doc.exists) {
        const userData = doc.data();
        
        // Update UI with additional user data
        if (userData.username && document.getElementById('userProfileUsername')) {
          document.getElementById('userProfileUsername').textContent = userData.username;
        }
        
        if (userData.profileImage && userProfileImage) {
          userProfileImage.src = userData.profileImage;
        }
      }
    }).catch(error => {
      console.error('Error getting user data:', error);
    });
  }
  
  // Function to update UI for logged-out user
  function updateUIForLoggedOutUser() {
    // Show logged-out elements, hide logged-in elements
    const loggedOutElements = document.querySelectorAll('.logged-out');
    const loggedInElements = document.querySelectorAll('.logged-in');
    
    loggedOutElements.forEach(element => {
      element.style.display = 'block';
    });
    
    loggedInElements.forEach(element => {
      element.style.display = 'none';
    });
  }
  
  // Function to check and create user data if it doesn't exist
  function checkAndCreateUserData(user) {
    db.collection('users').doc(user.uid).get().then(doc => {
      if (!doc.exists) {
        // User data doesn't exist, create it
        const userData = {
          uid: user.uid,
          email: user.email,
          username: user.displayName || user.email.split('@')[0],
          displayName: user.displayName || '',
          profileImage: user.photoURL || '',
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          lastLogin: firebase.firestore.FieldValue.serverTimestamp(),
          userType: 'client',
          // Additional user data fields
          phone: '',
          location: '',
          bio: '',
          skills: [],
          rating: 0,
          completedOrders: 0,
          ongoingOrders: 0
        };
        
        db.collection('users').doc(user.uid).set(userData)
          .then(() => {
            console.log('User data created successfully');
          })
          .catch(error => {
            console.error('Error creating user data:', error);
          });
      } else {
        // Update last login time
        db.collection('users').doc(user.uid).update({
          lastLogin: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
    }).catch(error => {
      console.error('Error checking user data:', error);
    });
  }
  
  // Logout functionality
  const logoutButtons = document.querySelectorAll('.logout-btn');
  logoutButtons.forEach(button => {
    button.addEventListener('click', function() {
      auth.signOut().then(() => {
        console.log('User signed out successfully');
        window.location.href = 'index.html';
      }).catch(error => {
        console.error('Sign out error:', error);
      });
    });
  });
});