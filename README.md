# Click Fit - Fitness Website

A modern, responsive fitness website built with HTML, CSS, JavaScript, Bootstrap, jQuery, Node.js, and MySQL.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Animations**: Multiple CSS animations including floating cards, pulse buttons, and smooth transitions
- **Fun Facts**: Dynamic content loaded via AJAX from Numbers API
- **Image Upload**: Drag & drop functionality with instant preview
- **Modern UI**: Clean and professional design with gradient effects
- **Backend API**: Node.js/Express server with file upload handling
- **Database**: MySQL with stored procedures for user management

## Technologies Used

### Frontend
- HTML5
- CSS3 (with animations)
- JavaScript (ES6+)
- Bootstrap 5
- jQuery 3.7
- Font Awesome Icons

### Backend
- Node.js
- Express.js
- Multer (file upload)
- MySQL2
- CORS

## Project Structure

```
click-fit/
├── index.html              # Main HTML file
├── styles.css              # Custom CSS with animations
├── script.js               # jQuery and JavaScript logic
├── server.js               # Node.js backend server
├── package.json            # Node.js dependencies
├── database.sql            # MySQL database setup script
├── README.md               # Project documentation
└── upload_images/          # Directory for uploaded images (auto-created)
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm (Node Package Manager)

### Step 1: Clone or Download the Project

```bash
cd click-fit
```

### Step 2: Install Node.js Dependencies

```bash
npm install
```

### Step 3: Setup MySQL Database

1. Make sure MySQL server is running
2. Open MySQL command line or MySQL Workbench
3. Run the database setup script:

```bash
mysql -u root -p < database.sql
```

Or manually execute the SQL commands from `database.sql` in your MySQL client.

4. Update database credentials in `server.js` if needed:

```javascript
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '', // Update with your MySQL password
    database: 'clickfit_db'
};
```

### Step 4: Start the Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

### Step 5: Access the Website

Open your browser and navigate to:
```
http://localhost:3000
```

## Features Breakdown

### 1. Hero Section
- Animated statistics cards with counter animation
- Gradient text effects
- Floating animations
- Smooth scroll indicator

### 2. Fun Facts Section
- AJAX call to Numbers API on page load
- Displays interesting facts about dates
- Smooth slide-in animation

### 3. Programs Section
- Three main fitness programs
- Hover effects with lift animation
- Rotating icons on hover
- Card-based layout

### 4. Image Upload Gallery
- Drag and drop functionality
- Click to browse alternative
- Image preview before upload
- Multiple file upload support
- Server-side validation
- Files saved to `upload_images` folder

### 5. Trainers Section
- Trainer cards with scale-on-hover effect
- Professional layout
- Placeholder avatars

### 6. Responsive Navigation
- Fixed navigation bar with scroll effect
- Mobile-friendly hamburger menu
- Smooth scrolling to sections

## API Endpoints

### Image Upload
- **POST** `/upload`
  - Accepts multiple image files
  - Max file size: 5MB per image
  - Accepted formats: JPEG, JPG, PNG, GIF, WEBP
  - Returns: Upload status and file information

### User Management
- **POST** `/api/users`
  - Creates new user using stored procedure
  - Body: `{ email, password, type, active }`
  - Returns: Success status and user data

- **GET** `/api/users`
  - Retrieves all users
  - Returns: List of users (password excluded)

### Images
- **GET** `/images`
  - Returns list of all uploaded images

## Database Schema

### Users Table

| Column     | Type         | Description                    |
|------------|--------------|--------------------------------|
| userId     | INT          | Primary key (auto-increment)   |
| email      | VARCHAR(255) | User email (unique)            |
| password   | VARCHAR(255) | User password                  |
| type       | VARCHAR(50)  | User type (admin/member/trainer)|
| active     | TINYINT(1)   | Active status (1=active, 0=inactive)|
| created_at | TIMESTAMP    | Record creation timestamp      |
| updated_at | TIMESTAMP    | Record update timestamp        |

### Stored Procedure: addUser

```sql
CALL addUser(email, password, type, active);
```

Example:
```sql
CALL addUser('user@example.com', 'password123', 'member', 1);
```

## Animations

The website includes several CSS animations:

1. **Logo Float**: Navbar logo floating animation
2. **Fade In Up**: Elements appearing from bottom
3. **Pulse**: Button pulsing effect
4. **Floating**: Statistical cards floating animation
5. **Bounce**: Scroll indicator bounce
6. **Slide In**: Content sliding from left
7. **Hover Lift**: Cards lifting on hover
8. **Scale on Hover**: Elements scaling on hover
9. **Ripple**: Button click ripple effect

## Responsive Breakpoints

- **Desktop**: 1200px and above
- **Laptop**: 992px - 1199px
- **Tablet**: 768px - 991px
- **Mobile**: Below 768px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The navigation links (Programs, Trainers, Gallery, Join Now) work with smooth scrolling
- Image uploads are stored locally in the `upload_images` folder
- The Numbers API call fetches a random fact about January 30th
- Passwords in the database should be hashed in a production environment (currently stored as plain text for demo purposes)

## Security Considerations

For production deployment:
- Hash passwords using bcrypt before storing
- Add user authentication (JWT or sessions)
- Implement CSRF protection
- Add rate limiting for API endpoints
- Use environment variables for sensitive data
- Enable HTTPS
- Sanitize user inputs
- Add image file validation on both client and server

## Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Verify MySQL server is running
- Check database credentials in server.js

### Image upload fails
- Ensure `upload_images` directory has write permissions
- Check file size (max 5MB)
- Verify file format is supported

### Database connection error
- Verify MySQL credentials
- Check if database `clickfit_db` exists
- Ensure MySQL server is running

## Future Enhancements

- User authentication system
- User dashboard
- Workout tracking
- Nutrition plans
- Progress photos gallery
- Member forum
- Online class booking
- Payment integration

## License

This project is for demonstration purposes.

## Author

Developed as a technical skills demonstration project.
