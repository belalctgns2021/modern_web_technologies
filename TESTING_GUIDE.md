# Testing Guide

## 🎯 Application is Live!

**Server Status**: ✅ Running
**URL**: http://localhost:3000
**Network URL**: http://192.168.10.186:3000

## 📝 Step-by-Step Testing Instructions

### 1. Test Landing Page
1. Open http://localhost:3000 in your browser
2. Verify all 7 sections are visible:
   - ✅ Hero section with "Discover Amazing Products"
   - ✅ Features section (3 feature cards)
   - ✅ About section with team image
   - ✅ Products section (4 featured items)
   - ✅ How It Works (3 steps)
   - ✅ Testimonials (3 customer reviews)
   - ✅ CTA section with newsletter signup
3. Check Navbar has: Home, Items, Login links
4. Check Footer is present at bottom
5. Test dark mode toggle (moon/sun icon in navbar)

### 2. Test Items List Page
1. Click "Items" in navbar OR "Start Exploring" button
2. Should navigate to http://localhost:3000/items
3. Verify all 6 products are displayed in grid
4. Each card should show:
   - Product image
   - Name
   - Description
   - Price
   - Rating stars
   - Stock quantity
5. Hover over cards to see animation effects

### 3. Test Item Details Page
1. From items page, click any product card
2. Should navigate to http://localhost:3000/items/[id]
3. Verify detailed view shows:
   - Large product image
   - Full product name
   - Category badge
   - Rating with stars
   - Full description
   - Price
   - Stock status
   - Product details panel
   - Related products section (4 items)
4. Click "Back to Products" to return
5. Click any related product to view its details

### 4. Test Authentication (Login)
1. Click "Login" button in navbar
2. Should navigate to http://localhost:3000/login
3. See login form with demo credentials displayed
4. Enter credentials:
   - **Email**: admin@gmail.com
   - **Password**: admin@123
5. Click "Sign In"
6. Should see success toast notification
7. Should redirect to http://localhost:3000/items
8. Navbar should now show:
   - "Admin User" name
   - "Add Product" link
   - "Logout" button

### 5. Test Protected Route (Add Product)
**Prerequisites**: Must be logged in

1. After logging in, click "Add Product" in navbar
2. Should navigate to http://localhost:3000/add-item
3. Fill in the form:
   - **Product Name**: Test Product
   - **Description**: This is a test product description
   - **Category**: Test Category
   - **Price**: 99.99
   - **Stock Quantity**: 50
   - **Rating**: 4.5
   - **Image URL**: https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400
4. Click "Add Product"
5. Should see success toast: "Product added successfully!"
6. Should redirect to /items page
7. Scroll down to see your new product in the list

### 6. Test Protected Route Access (Without Login)
1. Click "Logout" button
2. Try to access http://localhost:3000/add-item directly
3. Should redirect to http://localhost:3000/login
4. This confirms route protection is working

### 7. Test Logout
1. Login again (if logged out)
2. Click "Logout" button in navbar
3. Should redirect to homepage
4. Navbar should show "Login" button again
5. "Add Product" link should disappear

### 8. Test Dark Mode
1. Click the theme toggle button (moon/sun icon)
2. Page should switch between light and dark themes
3. Refresh the page
4. Theme preference should persist

### 9. Test Responsive Design
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1920px)
4. Verify layout adapts properly
5. Check navbar becomes mobile-friendly

### 10. Test Navigation Flow
Complete user journey:
1. Start at homepage (/)
2. Click "Start Exploring" → Goes to /items
3. Click a product → Goes to /items/[id]
4. Click "Back to Products" → Returns to /items
5. Click "Login" → Goes to /login
6. Login with credentials → Redirects to /items
7. Click "Add Product" → Goes to /add-item
8. Add a product → Redirects to /items with new product
9. Click "Logout" → Returns to homepage

## ✅ Expected Results Checklist

- [ ] Landing page loads with all 7 sections
- [ ] Items page shows all products
- [ ] Item details page displays full information
- [ ] Login works with demo credentials
- [ ] Toast notifications appear on actions
- [ ] Protected route redirects when not logged in
- [ ] Add product form works and saves data
- [ ] Logout clears session
- [ ] Dark mode toggles and persists
- [ ] All navigation links work correctly
- [ ] Responsive design works on mobile
- [ ] No console errors in browser DevTools

## 🐛 Common Issues & Solutions

### Issue: Page not loading
**Solution**: Check if server is running at http://localhost:3000

### Issue: Login not working
**Solution**: Verify credentials are exactly:
- Email: admin@example.com
- Password: admin123

### Issue: Can't add product
**Solution**: Make sure you're logged in first

### Issue: Images not loading
**Solution**: Check internet connection (images are from external URLs)

### Issue: Dark mode not working
**Solution**: Clear browser cache and localStorage

## 📊 Test Data

### Demo Credentials
- **Email**: admin@example.com
- **Password**: admin123

### Sample Product Data (for testing Add Product)
```
Name: Wireless Mouse
Description: Ergonomic wireless mouse with 2.4GHz connectivity
Category: Electronics
Price: 29.99
Stock: 100
Rating: 4.7
Image: https://images.unsplash.com/photo-1527814050087-3793815479db?w=400
```

## 🎉 Success Criteria

All features are working if:
1. ✅ Can browse all pages without errors
2. ✅ Can login and logout successfully
3. ✅ Can view product list and details
4. ✅ Can add new products when logged in
5. ✅ Protected routes redirect properly
6. ✅ Toast notifications appear
7. ✅ Dark mode works
8. ✅ Responsive on all devices

## 📞 Need Help?

If you encounter any issues:
1. Check browser console for errors (F12)
2. Verify server is running (check terminal)
3. Clear browser cache and cookies
4. Restart the development server

---

**Happy Testing! 🚀**
