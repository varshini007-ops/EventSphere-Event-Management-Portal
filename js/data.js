
// ========================================
// EVENTSPHERE - EVENT DATA
// ========================================

const events = [

    {
        id: 1,
        title: "Music Festival 2027",
        category: "Music",
        date: "2027-02-15",
        time: "6:00 PM",
        location: "Chennai",
        price: 499,
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600",
        description: "Enjoy an exciting evening filled with live music and performances."
    },

    {
        id: 2,
        title: "Tech Innovation Summit",
        category: "Technology",
        date: "2027-03-10",
        time: "10:00 AM",
        location: "Bengaluru",
        price: 799,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
        description: "Explore new technologies and learn from industry experts."
    },

    {
        id: 3,
        title: "Food Carnival",
        category: "Food",
        date: "2027-04-05",
        time: "12:00 PM",
        location: "Coimbatore",
        price: 299,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
        description: "Discover delicious food and exciting culinary experiences."
    },

    {
        id: 4,
        title: "Rock Night Concert",
        category: "Music",
        date: "2027-05-12",
        time: "7:00 PM",
        location: "Chennai",
        price: 599,
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600",
        description: "Experience an energetic night of rock music."
    },

    {
        id: 5,
        title: "AI and Future Technology",
        category: "Technology",
        date: "2027-06-18",
        time: "9:30 AM",
        location: "Hyderabad",
        price: 999,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
        description: "Learn about artificial intelligence and future technologies."
    },

    {
        id: 6,
        title: "Street Food Festival",
        category: "Food",
        date: "2027-07-08",
        time: "11:00 AM",
        location: "Salem",
        price: 199,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
        description: "Enjoy popular street food from different regions."
    },

    {
        id: 7,
        title: "Startup Networking Event",
        category: "Business",
        date: "2027-08-14",
        time: "10:00 AM",
        location: "Bengaluru",
        price: 699,
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600",
        description: "Connect with entrepreneurs and startup professionals."
    },

    {
        id: 8,
        title: "Photography Exhibition",
        category: "Arts",
        date: "2027-09-20",
        time: "10:30 AM",
        location: "Chennai",
        price: 249,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
        description: "Explore creative photography and artistic exhibitions."
    },

    {
        id: 9,
        title: "Classical Music Evening",
        category: "Music",
        date: "2027-10-05",
        time: "6:30 PM",
        location: "Madurai",
        price: 399,
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600",
        description: "Enjoy a peaceful evening of classical music."
    },

    {
        id: 10,
        title: "Web Development Workshop",
        category: "Technology",
        date: "2027-11-12",
        time: "9:00 AM",
        location: "Coimbatore",
        price: 499,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
        description: "Learn modern web development concepts and techniques."
    },

    {
        id: 11,
        title: "International Food Expo",
        category: "Food",
        date: "2027-12-02",
        time: "11:30 AM",
        location: "Chennai",
        price: 349,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
        description: "Taste exciting dishes inspired by international cuisines."
    },

    {
        id: 12,
        title: "Business Leadership Summit",
        category: "Business",
        date: "2028-01-15",
        time: "10:00 AM",
        location: "Mumbai",
        price: 899,
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600",
        description: "Discover leadership strategies from experienced professionals."
    },

    {
        id: 13,
        title: "Art and Painting Workshop",
        category: "Arts",
        date: "2028-02-10",
        time: "2:00 PM",
        location: "Salem",
        price: 299,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
        description: "Explore painting techniques in a creative workshop."
    },

    {
        id: 14,
        title: "Electronic Music Festival",
        category: "Music",
        date: "2028-03-18",
        time: "7:30 PM",
        location: "Bengaluru",
        price: 749,
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600",
        description: "Enjoy electronic music and live DJ performances."
    },

    {
        id: 15,
        title: "Cyber Security Conference",
        category: "Technology",
        date: "2028-04-22",
        time: "9:00 AM",
        location: "Hyderabad",
        price: 899,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
        description: "Explore cybersecurity awareness and digital safety."
    },

    {
        id: 16,
        title: "Dessert and Bakery Festival",
        category: "Food",
        date: "2028-05-14",
        time: "12:00 PM",
        location: "Coimbatore",
        price: 249,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
        description: "Discover delicious desserts and bakery creations."
    },

    {
        id: 17,
        title: "Entrepreneurship Workshop",
        category: "Business",
        date: "2028-06-09",
        time: "10:00 AM",
        location: "Chennai",
        price: 599,
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600",
        description: "Learn the fundamentals of starting a business."
    },

    {
        id: 18,
        title: "Digital Art Exhibition",
        category: "Arts",
        date: "2028-07-16",
        time: "11:00 AM",
        location: "Bengaluru",
        price: 299,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
        description: "Experience modern digital artwork and creative designs."
    },

    {
        id: 19,
        title: "Live Acoustic Concert",
        category: "Music",
        date: "2028-08-20",
        time: "6:00 PM",
        location: "Madurai",
        price: 449,
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600",
        description: "Enjoy beautiful acoustic music and live performances."
    },

    {
        id: 20,
        title: "Robotics Innovation Expo",
        category: "Technology",
        date: "2028-09-25",
        time: "10:00 AM",
        location: "Chennai",
        price: 699,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
        description: "Explore robotics projects and emerging innovations."
    },

    {
        id: 21,
        title: "Traditional Cuisine Festival",
        category: "Food",
        date: "2028-10-12",
        time: "12:30 PM",
        location: "Salem",
        price: 199,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
        description: "Experience traditional dishes and regional flavours."
    }

];
