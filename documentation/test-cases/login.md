# Test Cases - Login

---

## CT001 - Login with valid credentials

**Feature:** Login

**Steps:**

1. Open the Login page.
2. Enter a valid email address.
3. Enter a valid password.
4. Click the **Login** button.

**Expected Result:**

The user is successfully authenticated and redirected to the application's home page.

---

## CT002 - Login with empty email and valid password

**Feature:** Login

**Steps:**

1. Open the Login page.
2. Leave the **Email** field empty.
3. Enter a valid password.
4. Click the **Login** button.

**Expected Result:**

The system displays the message **"Invalid email."**

---

## CT003 - Login with valid email and invalid password

**Feature:** Login

**Steps:**

1. Open the Login page.
2. Enter a valid email address.
3. Enter an invalid password.
4. Click the **Login** button.

**Expected Result:**

The system displays the message **"Invalid password."**

---

## CT004 - Login with valid email and empty password

**Feature:** Login

**Steps:**

1. Open the Login page.
2. Enter a valid email address.
3. Leave the **Password** field empty.
4. Click the **Login** button.

**Expected Result:**

The system displays the message **"Invalid password."**

---

## CT005 - Login with invalid email format and valid password

**Feature:** Login

**Steps:**

1. Open the Login page.
2. Enter an email address with an invalid format.
3. Enter a valid password.
4. Click the **Login** button.

**Expected Result:**

The system displays the message **"Invalid email."**

---

## CT006 - Login with invalid email format and invalid password

**Feature:** Login

**Steps:**

1. Open the Login page.
2. Enter an email address with an invalid format.
3. Enter an invalid password.
4. Click the **Login** button.

**Expected Result:**

The system displays the message **"Invalid email."**