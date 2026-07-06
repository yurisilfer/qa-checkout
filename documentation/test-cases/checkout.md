# Test Cases - Checkout

---

## CT001 - Place an order with valid data

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Fill in all required billing information with valid data.
4. Submit the billing information.
5. Select **HTML Payment**.
6. Submit the payment.

**Expected Result:**

The order is successfully placed, and the confirmation page is displayed.

---

## CT002 - Place an order without entering First Name

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **First Name** field empty.
4. Fill in the remaining required billing information.
5. Submit the billing information.
6. Select **HTML Payment**.
7. Submit the payment.

**Expected Result:**

The system displays the message **"The First Name field is required."**

---

## CT003 - Place an order without entering Last Name

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **Last Name** field empty.
4. Fill in the remaining required billing information.
5. Submit the billing information.
6. Select **HTML Payment**.
7. Submit the payment.

**Expected Result:**

The system displays the message **"The Last Name field is required."**

---

## CT004 - Place an order without entering Company Name

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **Company Name** field empty.
4. Fill in the remaining required billing information.
5. Submit the billing information.
6. Select **HTML Payment**.
7. Submit the payment.

**Expected Result:**

The system displays the message **"The Company Name field is required."**

---

## CT005 - Place an order without entering Email

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **Email** field empty.
4. Fill in the remaining required billing information.
5. Submit the billing information.
6. Select **HTML Payment**.
7. Submit the payment.

**Expected Result:**

The system displays the messages:

- **"The Email field is required or invalid."**
- **"Please provide payment information."**

---

## CT006 - Place an order without selecting a Country

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **Country** field unselected.
4. Fill in the remaining required billing information.
5. Submit the billing information.

**Expected Result:**

The system displays the message **"The Country field is required."**

---

## CT007 - Place an order without selecting a State/City

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **State/City** field unselected.
4. Fill in the remaining required billing information.
5. Submit the billing information.

**Expected Result:**

The system displays the message **"The City field is required."**

---

## CT008 - Place an order without entering Zip Code

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **Zip Code** field empty.
4. Fill in the remaining required billing information.
5. Submit the billing information.

**Expected Result:**

The system displays the message **"The Zip Code field is required."**

---

## CT009 - Place an order without entering Full Address

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave the **Address** field empty.
4. Fill in the remaining required billing information.
5. Submit the billing information.

**Expected Result:**

The system displays the message **"The Address field is required."**

---

## CT010 - Place an order with all required fields left blank

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Leave all required fields empty.
4. Submit the billing information.
5. Select **HTML Payment**.
6. Submit the payment.

**Expected Result:**

The system displays validation messages for all required fields and prevents the order from being completed.

---

## CT011 - Enter numeric characters in the First Name field

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Enter numeric characters in the **First Name** field.
4. Fill in the remaining required billing information.
5. Submit the billing information.
6. Select **HTML Payment**.
7. Submit the payment.

**Expected Result:**

The system validates the First Name field according to the business rules.

---

## CT012 - Enter numeric characters in the Last Name field

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Enter numeric characters in the **Last Name** field.
4. Fill in the remaining required billing information.
5. Submit the billing information.
6. Select **HTML Payment**.
7. Submit the payment.

**Expected Result:**

The system validates the Last Name field according to the business rules.

---

## CT013 - Enter alphabetic characters in the Zip Code field

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Enter alphabetic characters in the **Zip Code** field.
4. Fill in the remaining required billing information.
5. Submit the billing information.

**Expected Result:**

The system validates the Zip Code field according to the business rules.

---

## CT014 - Place an order using Mobile Banking

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Fill in all required billing information.
4. Submit the billing information.
5. Select **Mobile Banking** as the payment method.
6. Submit the payment.

**Expected Result:**

The order is successfully placed using the Mobile Banking payment method.

---

## CT015 - Place an order using PayPal

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Fill in all required billing information.
4. Submit the billing information.
5. Select **PayPal** as the payment method.
6. Submit the payment.

**Expected Result:**

The order is successfully placed using PayPal.

---

## CT016 - Place an order without selecting "Save in Address Book"

**Feature:** Checkout

**Steps:**

1. Log in with a valid user.
2. Open the Checkout page.
3. Fill in all required billing information.
4. Leave the **Save in Address Book** option unchecked.
5. Submit the billing information.
6. Select **HTML Payment**.
7. Submit the payment.

**Expected Result:**

The order is successfully placed without saving the address to the address book.