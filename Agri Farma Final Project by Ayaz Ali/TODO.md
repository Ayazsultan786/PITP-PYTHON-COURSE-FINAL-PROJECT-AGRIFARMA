# Integration of Client-Side UI with Server-Side Persistence

## Pending Tasks
- [ ] Modify templates/index.html: Change login and register buttons to links to /auth/login and /auth/register; remove client-side modals for login/register.
- [ ] Update app/static/js/app.js: Remove modal handling for login/register; update event listeners to navigate to Flask routes; ensure other buttons (e.g., btnSellProduce, btnRegisterConsultant, btnNewThread) already link correctly; remove or adapt sample data usage to fetch from server if needed, but for now, keep for UI demo and ensure actions persist.
- [ ] Test login/register via Flask routes to ensure data saves to DB.
- [ ] Verify that adding products, registering consultants, creating threads use the backend and persist data.
- [ ] Ensure navigation and form submissions work properly.
- [ ] After changes, test each feature: register user, login, add product, register consultant, create thread.

## Add Create Admin Feature

## Pending Tasks
- [x] Add create_admin route in app/routes/admin.py
- [x] Add link to create admin in app/templates/admin/dashboard.html
- [x] Test creating a new admin user (app is running on http://127.0.0.1:5000)
