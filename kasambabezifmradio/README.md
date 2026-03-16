# Kasambabezi FM - Kariba's Premier Radio Station

A modern, responsive website for Kasambabezi FM radio station in Kariba, Zimbabwe. This website provides live streaming capabilities, show schedules, DJ profiles, and interactive features for listeners.

## Features

### 🎵 **Live Streaming**
- Real-time audio streaming with custom player controls
- Play/pause functionality
- Volume control and mute options
- Stream sharing capabilities
- Automatic reconnection on connection loss

### 📅 **Show Schedule**
- Complete weekly programming schedule
- Current show detection based on time
- Detailed show descriptions
- Time-based content updates

### 🎤 **DJ Profiles**
- Professional DJ profiles with photos
- Social media integration
- Show information and specialties
- Contact information

### 📰 **News & Updates**
- Latest local news and updates
- Community announcements
- Event information
- Responsive news grid layout

### 💬 **Interactive Features**
- Song request system
- Contact form
- Social media integration
- Mobile-responsive design

### 🎨 **Modern Design**
- Responsive layout for all devices
- Dark theme with purple accent colors
- Smooth animations and transitions
- Accessibility features
- Keyboard shortcuts support

## Technology Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework
- **Vanilla JavaScript** - Interactive functionality
- **Font Awesome** - Icon library
- **HTML5 Audio API** - Media streaming

## File Structure

```
kasambabezifmradio/
├── index.html          # Main HTML file
├── style.css           # Custom CSS styles
├── script.js           # JavaScript functionality
├── README.md           # Documentation
└── assets/             # Static assets (if needed)
```

## Setup Instructions

### Local Development

1. Clone or download the files to your local machine
2. Place them in your web server directory (e.g., XAMPP/htdocs)
3. Start your local web server
4. Access the website via `http://localhost/kasambabezifmradio`

### Production Deployment

1. Upload all files to your web server
2. Update the streaming URL in `index.html` (line with `stream.kasambabezifm.com`)
3. Configure your actual streaming endpoint
4. Update contact information and social media links
5. Test all functionality

## Configuration

### Audio Streaming

Update the streaming URL in `index.html`:

```html
<source src="YOUR_STREAMING_URL_HERE" type="audio/mpeg">
```

### Contact Information

Update contact details in the HTML:

- Phone number
- Email address
- Physical address
- Social media links

### Schedule Management

The schedule is currently hardcoded. To make it dynamic:

1. Create a JSON file with schedule data
2. Update the JavaScript to load and display schedule dynamically
3. Add admin interface for schedule management

## Features in Detail

### Live Player Controls

- **Play/Pause**: Toggle audio playback
- **Volume**: Adjust volume or mute
- **Share**: Share the station with others
- **Now Playing**: Displays current song information
- **Current Show**: Shows what's currently on air

### Song Request System

- User-friendly form for song requests
- Input validation
- Success notifications
- Mobile-responsive design

### Keyboard Shortcuts

- **Space**: Play/Pause
- **M**: Mute/Unmute

### Responsive Design

- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interface
- Accessible navigation

## Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- Optimized images with lazy loading
- Efficient CSS and JavaScript
- Service Worker support (optional)
- Minimal external dependencies

## Security Considerations

- HTTPS recommended for streaming
- Input validation on forms
- XSS protection implemented
- Secure streaming protocols

## Future Enhancements

- **Admin Panel**: For schedule and content management
- **Podcast Integration**: Archive past shows
- **Live Chat**: Real-time listener interaction
- **Analytics**: Listener statistics and insights
- **Mobile App**: Native mobile applications
- **API Integration**: Third-party service connections

## Support

For technical support or questions about the website:

- Email: info@kasambabezifm.com
- Phone: +263 123 456 789

## License

This project is proprietary to Kasambabezi FM. All rights reserved.

---

**Kasambabezi FM - Kariba's Voice of the Community**
*FM 101.5 MHz | Streaming Online 24/7*
