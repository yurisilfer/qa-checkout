# Test Cases - Register

---

## CT001 - Register with valid data

**Feature:** Register

**Steps:**

1. Open the Register page.
2. Enter a valid name.
3. Enter a valid email address.
4. Enter a valid password.
5. Click the **Register** button.

**Expected Result:**

The user account is successfully created, and a success message is displayed.

---

## CT002 - Register with all required fields empty

**Feature:** Register

**Steps:**

1. Open the Register page.
2. Leave the **Name**, **Email**, and **Password** fields empty.
3. Click the **Register** button.

**Expected Result:**

The system displays the message **"The Name field is required."**

---

## CT003 - Register with empty name

**Feature:** Register

**Steps:**

1. Open the Register page.
2. Leave the **Name** field empty.
3. Enter a valid email address.
4. Enter a valid password.
5. Click the **Register** button.

**Expected Result:**

The system displays the message **"The Name field is required."**

---

## CT004 - Register with empty email

**Feature:** Register

**Steps:**

1. Open the Register page.
2. Enter a valid name.
3. Leave the **Email** field empty.
4. Enter a valid password.
5. Click the **Register** button.

**Expected Result:**

The system displays the message **"The Email field must be filled correctly."**

---

## CT005 - Register with invalid email format

**Feature:** Register

**Steps:**

1. Open the Register page.
2. Enter a valid name.
3. Enter an email address with an invalid format.
4. Enter a valid password.
5. Click the **Register** button.

**Expected Result:**

The system displays the message **"The Email field must be filled correctly."**

---

## CT006 - Register with empty password

**Feature:** Register

**Steps:**

1. Open the Register page.
2. Enter a valid name.
3. Enter a valid email address.
4. Leave the **Password** field empty.
5. Click the **Register** button.

**Expected Result:**

The system displays the message **"The Password field must contain at least 6 characters."**

---

## CT007 - Register with invalid password

**Feature:** Register

**Steps:**

1. Open the Register page.
2. Enter a valid name.
3. Enter a valid email address.
4. Enter a password with fewer than 6 characters.
5. Click the **Register** button.

**Expected Result:**

The system displays the message **"The Password field must contain at least 6 characters."**