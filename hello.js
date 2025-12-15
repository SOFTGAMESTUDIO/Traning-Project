
    // Data for all sections
    const coursesData = [
      {
        id: 1,
        title: "Full Stack Web Development Bootcamp",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000",
        rating: 4.8,
        reviews: "2.5k",
        duration: "12 Weeks",
        description: "Master HTML, CSS, JavaScript, React, Node.js, MongoDB and build real-world projects.",
        price: "Free",
        originalPrice: "₹29999"
      },
      {
        id: 2,
        title: "Data Science & Machine Learning Fundamentals",
        category: "Data Science",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000",
        rating: 4.7,
        reviews: "1.8k",
        duration: "10 Weeks",
        description: "Learn Python, Pandas, NumPy, Scikit-learn and build ML models from scratch.",
        price: "Free",
        originalPrice: "₹24999"
      },
      {
        id: 3,
        title: "Digital Marketing Mastery",
        category: "Marketing",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1000",
        rating: 4.6,
        reviews: "1.5k",
        duration: "8 Weeks",
        description: "Master SEO, Social Media Marketing, Google Ads, Analytics and Email Marketing.",
        price: "Free",
        originalPrice: "₹1999"
      },
      {
        id: 4,
        title: "UI/UX Design Principles",
        category: "Design",
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1000",
        rating: 4.9,
        reviews: "2.1k",
        duration: "6 Weeks",
        description: "Learn user-centered design, prototyping, wireframing, and design thinking.",
        price: "Free",
        originalPrice: "₹1799"
      },
      {
        id: 5,
        title: "Cloud Computing with AWS",
        category: "Cloud",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000",
        rating: 4.8,
        reviews: "1.7k",
        duration: "8 Weeks",
        description: "Master AWS services: EC2, S3, RDS, Lambda, and deploy scalable applications.",
        price: "Free",
        originalPrice: "₹2290"
      },
      {
        id: 6,
        title: "Entrepreneurship Fundamentals",
        category: "Business",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000",
        rating: 4.7,
        reviews: "1.3k",
        duration: "6 Weeks",
        description: "Learn to validate ideas, build business models, pitch to investors and launch startups.",
        price: "Free",
        originalPrice: "₹1790"
      }
    ];

    const companiesData = [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Logo_of_Twitter.svg/512px-Logo_of_Twitter.svg.png",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/2560px-Google_2015_logo.svg.png",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1667px-Apple_logo_black.svg.png",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/1024px-Facebook_Logo_%282019%29.png"
    ];

    const pricingData = [
      {
        id: 1,
        name: "Free Plan",
        description: "For individual learners",
        price: "₹0",
        period: "/ forever",
        badge: "MOST POPULAR",
        features: [
          "Access to all free courses",
          "Community support",
          "Downloadable resources",
          "Basic certificates",
          "Monthly webinars"
        ],
        buttonText: "Get Started Free"
      },
      {
        id: 2,
        name: "Premium Plan",
        description: "For career-focused learners",
        price: "₹299",
        period: "/ month",
        features: [
          "All Free Plan features",
          "Professional certificates",
          "1-on-1 mentorship sessions",
          "Career coaching",
          "Project reviews",
          "Job placement assistance"
        ],
        buttonText: "Get Premium"
      },
      {
        id: 3,
        name: "Enterprise Plan",
        description: "For teams & organizations",
        price: "Custom",
        period: "pricing",
        features: [
          "All Premium Plan features",
          "Custom learning paths",
          "Admin dashboard",
          "Progress tracking",
          "Dedicated account manager",
          "Custom content development"
        ],
        buttonText: "Contact Sales"
      }
    ];

    const statsData = [
      { value: "250K+", label: "Active Learners" },
      { value: "1.2M+", label: "Course Enrollments" },
      { value: "98%", label: "Satisfaction Rate" },
      { value: "500+", label: "Free Resources" }
    ];

    const testimonialsData = [
      {
        id: 1,
        text: "\"The free web development course completely changed my career trajectory. I went from working retail to landing a junior developer position in just 6 months!\"",
        name: "Sarah Johnson",
        role: "Junior Developer at TechCorp",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg"
      },
      {
        id: 2,
        text: "\"I couldn't afford expensive bootcamps, but LearnPoint's free data science program gave me all the skills I needed to transition into this field. Forever grateful!\"",
        name: "Michael Chen",
        role: "Data Analyst at DataInsights",
        avatar: "https://randomuser.me/api/portraits/men/54.jpg"
      },
      {
        id: 3,
        text: "\"The quality of free content here rivals paid platforms. The UX design course helped me build a portfolio that landed me my dream job at a top design agency.\"",
        name: "Emma Rodriguez",
        role: "UX Designer at CreativeMinds",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg"
      }
    ];

    const contactInfo = [
      {
        icon: "fas fa-map-marker-alt",
        title: "Our Location",
        content: "123 Education Street, Learning City, LC 12345"
      },
      {
        icon: "fas fa-phone-alt",
        title: "Phone Number",
        content: "+1 (555) 123-4567"
      },
      {
        icon: "fas fa-envelope",
        title: "Email Address",
        content: "support@learnpoint.com"
      },
      {
        icon: "fas fa-clock",
        title: "Working Hours",
        content: "Monday-Friday: 9AM - 6PM"
      }
    ];

    const formFields = [
      { id: "name", type: "text", label: "Full Name", placeholder: "Enter your name" },
      { id: "email", type: "email", label: "Email Address", placeholder: "Enter your email" },
      { id: "subject", type: "text", label: "Subject", placeholder: "Enter subject" },
      { id: "message", type: "textarea", label: "Message", placeholder: "Enter your message" }
    ];

    const footerData = [
      {
        title: "Quick Links",
        links: ["Home", "Courses", "Pricing", "Resources", "Contact"]
      },
      {
        title: "Popular Courses",
        links: ["Web Development", "Data Science", "Digital Marketing", "UI/UX Design", "Cloud Computing"]
      },
      {
        title: "Resources",
        links: ["Blog", "Tutorials", "Webinars", "E-books", "Career Guides"]
      }
    ];

    // Functions to generate content
    function generateCourses() {
      const container = document.getElementById('courses-container');
      container.innerHTML = coursesData.map(course => `
        <div class="course-card bg-white rounded-xl overflow-hidden transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-2 relative">
          <div class="free-badge absolute top-4 right-4 bg-green-500 text-white py-1 px-4 rounded-full font-semibold text-sm z-10">FREE</div>
          <div class="course-image h-48 overflow-hidden">
            <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover">
          </div>
          <div class="course-content p-6">
            <span class="course-category bg-purple-50 text-primary text-xs font-semibold py-1 px-3 rounded-full inline-block mb-3">${course.category}</span>
            <h3 class="course-title text-xl font-bold mb-3">${course.title}</h3>
            <div class="course-info flex justify-between text-gray-600 text-sm mb-4">
              <div class="course-rating flex items-center gap-1 text-yellow-500">
                <i class="fas fa-star"></i> ${course.rating} (${course.reviews})
              </div>
              <div>${course.duration}</div>
            </div>
            <p class="text-gray-600 mb-5">${course.description}</p>
            <div class="course-meta flex justify-between items-center pt-4 border-t border-gray-100">
              <div>
                <span class="course-price text-lg font-bold text-primary">${course.price}</span>
                <span class="original-price text-gray-400 text-sm line-through ml-1">${course.originalPrice}</span>
              </div>
              <button class="enroll-btn bg-primary text-white py-2 px-5 rounded-full font-semibold transition-all duration-300 hover:bg-purple-800">Enroll Now</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    function generateCompanies() {
      const container = document.getElementById('companies-container');
      container.innerHTML = companiesData.map(company => `
        <div class="company-card bg-white p-6 rounded-xl flex justify-center items-center h-32 shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <img src="${company}" alt="Company Logo" class="max-h-16 max-w-full opacity-70 transition-all duration-300 hover:opacity-100">
        </div>
      `).join('');
    }

    function generatePricing() {
      const container = document.getElementById('pricing-container');
      container.innerHTML = pricingData.map(plan => `
        <div class="pricing-card bg-white rounded-xl p-8 border-2 border-hoverbg transition-all duration-300 hover:border-secondary hover:shadow-xl hover:-translate-y-2 relative">
          ${plan.badge ? `<div class="popular-badge absolute -top-3 right-6 bg-primary text-white py-1 px-5 rounded-full font-semibold text-sm">${plan.badge}</div>` : ''}
          <div class="pricing-header text-center mb-8">
            <h3 class="pricing-name text-xl font-bold text-primary mb-1">${plan.name}</h3>
            <p class="pricing-desc text-gray-600">${plan.description}</p>
          </div>
          <div class="pricing-price text-3xl font-extrabold text-center mb-8">
            ${plan.price} <span class="text-base font-medium text-gray-600">${plan.period}</span>
          </div>
          <div class="pricing-features mb-8">
            ${plan.features.map(feature => `
              <div class="feature-item flex items-center gap-3 mb-4 text-gray-700">
                <i class="fas fa-check-circle text-primary"></i>
                <span>${feature}</span>
              </div>
            `).join('')}
          </div>
          <a href="#" class="pricing-btn bg-primary text-white py-4 rounded-full font-semibold text-center block transition-all duration-300 hover:bg-purple-800 hover:-translate-y-0.5 hover:shadow-md">
            ${plan.buttonText}
          </a>
        </div>
      `).join('');
    }

    function generateStats() {
      const container = document.getElementById('stats-container');
      container.innerHTML = statsData.map(stat => `
        <div class="stat-item bg-white/10 p-8 rounded-xl backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:-translate-y-1">
          <div class="stat-value text-3xl font-extrabold mb-3">${stat.value}</div>
          <div class="stat-label text-xl font-medium">${stat.label}</div>
        </div>
      `).join('');
    }

    function generateTestimonials() {
      const container = document.getElementById('testimonials-container');
      container.innerHTML = testimonialsData.map(testimonial => `
        <div class="testimonial-card bg-white rounded-xl p-8 shadow-md relative">
          <p class="testimonial-text italic text-gray-700 mb-8">${testimonial.text}</p>
          <div class="testimonial-author flex items-center gap-4">
            <div class="author-avatar w-14 h-14 rounded-full overflow-hidden border-2 border-hoverbg">
              <img src="${testimonial.avatar}" alt="${testimonial.name}">
            </div>
            <div class="author-info">
              <h4 class="font-bold">${testimonial.name}</h4>
              <p class="text-gray-600 text-sm">${testimonial.role}</p>
            </div>
          </div>
        </div>
      `).join('');
    }

    function generateContactInfo() {
      const container = document.querySelector('.contact-info');
      container.innerHTML = contactInfo.map(info => `
        <div class="contact-item flex gap-4 items-start">
          <div class="contact-icon bg-lightbg w-12 h-12 rounded-full flex items-center justify-center text-primary text-lg">
            <i class="${info.icon}"></i>
          </div>
          <div class="contact-details">
            <h4 class="font-bold mb-1">${info.title}</h4>
            <p class="text-gray-600">${info.content}</p>
          </div>
        </div>
      `).join('');
    }

    function generateContactForm() {
      const form = document.querySelector('.contact-form form');
      form.innerHTML = formFields.map(field => `
        <div class="form-group mb-6">
          <label for="${field.id}" class="block font-semibold mb-2 text-gray-700">${field.label}</label>
          ${field.type === 'textarea' ? 
            `<textarea id="${field.id}" class="form-control w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent" placeholder="${field.placeholder}"></textarea>` : 
            `<input type="${field.type}" id="${field.id}" class="form-control w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent" placeholder="${field.placeholder}">`
          }
        </div>
      `).join('') + `
        <button type="submit" class="submit-btn bg-primary text-white py-4 rounded-xl font-semibold w-full transition-all duration-300 hover:bg-purple-800 hover:-translate-y-0.5 hover:shadow-md">
          Send Message
        </button>
      `;
    }

    function generateFooter() {
      const container = document.querySelector('.footer-grid');
      
      // First column (logo and description)
      container.innerHTML = `
        <div class="footer-col">
          <div class="logo flex items-center gap-3 mb-6">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z' fill='%23a294f9'/%3E%3C/svg%3E" alt="LearnPoint Logo" class="w-10 h-10">
            <h1 class="text-2xl font-bold text-secondary font-serif">Learn<span class="text-purple-300">Point</span></h1>
          </div>
          <p class="text-gray-400 mb-6 leading-relaxed">
            Providing professional education resources for free to empower learners worldwide.
          </p>
          <div class="social-links flex gap-4">
            <a href="#" class="social-icon w-10 h-10 rounded-full bg-purple-900 flex items-center justify-center text-white transition-all duration-300 hover:bg-secondary hover:-translate-y-0.5">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="#" class="social-icon w-10 h-10 rounded-full bg-purple-900 flex items-center justify-center text-white transition-all duration-300 hover:bg-secondary hover:-translate-y-0.5">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="#" class="social-icon w-10 h-10 rounded-full bg-purple-900 flex items-center justify-center text-white transition-all duration-300 hover:bg-secondary hover:-translate-y-0.5">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="#" class="social-icon w-10 h-10 rounded-full bg-purple-900 flex items-center justify-center text-white transition-all duration-300 hover:bg-secondary hover:-translate-y-0.5">
              <i class="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      `;
      
      // Add other columns
      container.innerHTML += footerData.map(column => `
        <div class="footer-col">
          <h3 class="text-xl font-bold text-secondary mb-6">${column.title}</h3>
          <div class="footer-links flex flex-col gap-3">
            ${column.links.map(link => `
              <a href="#" class="text-gray-400 transition-all duration-300 hover:text-purple-300">${link}</a>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    // Initialize all content
    document.addEventListener('DOMContentLoaded', () => {
      generateCourses();
      generateCompanies();
      generatePricing();
      generateStats();
      generateTestimonials();
      generateContactInfo();
      generateContactForm();
      generateFooter();
      
      // Initialize event listeners
      document.querySelector('form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will contact you soon.');
        this.reset();
      });

      // Smooth scrolling
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
          });
        });
      });

      // Header scroll effect
      window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
          header.classList.add('shadow-md', 'bg-white');
          header.classList.remove('bg-gradient-to-br', 'from-lightbg', 'to-hoverbg', 'shadow-purple-100');
        } else {
          header.classList.remove('shadow-md', 'bg-white');
          header.classList.add('bg-gradient-to-br', 'from-lightbg', 'to-hoverbg', 'shadow-purple-100');
        }
      });
    });