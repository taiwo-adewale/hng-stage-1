# HNG Internship - Stage 1: Multi-Page Application

This project is an extension of the Stage 0 Profile Card task, evolving it into a multi-page static website. For Stage 1, two new pages were added: a **Contact Us** page with an accessible, client-side validated form, and an **About Me** page containing personal reflections on the internship journey.

The core focus remains on writing clean, semantic HTML, modern CSS, and well-structured vanilla JavaScript, with a strong emphasis on accessibility and testability.

## ✨ Live Demo

You can view the live project hosted here: **[https://shambles-hng-stage-1.netlify.app/](https://shambles-hng-stage-1.netlify.app/)**

---

## 🚀 Features

- **Multi-Page Navigation**: A shared header allows seamless navigation between the Home (Profile Card), About Me, and Contact Us pages.
- **Accessible Contact Form**:
  - Includes client-side validation for all required fields (name, email, subject, message).
  - Provides clear error messages linked to inputs via `aria-describedby` for screen reader users.
  - Displays a success message upon valid submission.
- **Reflective About Me Page**: A structured page built with semantic `<section>` and heading tags to share personal goals and thoughts.
- **Fully Responsive Design**: The layout adapts smoothly across mobile, tablet, and desktop devices.
- **Test-Ready Implementation**: All required elements across all pages include specific `data-testid` attributes for automated testing.

---

## 🛠️ Technologies Used

- **HTML5**: For semantic structure and content.
- **CSS3**: For styling, layout (Flexbox), and responsiveness.
- **Vanilla JavaScript**: For form validation, DOM manipulation, and dynamic content.

---

## ⚙️ How to Run Locally

No build tools or dependencies are required. To run this project on your local machine, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/taiwo-adewale/hng-stage-1.git](https://github.com/taiwo-adewale/hng-stage-1.git)
    ```

2.  **Navigate to the project directory:**

    ```bash
    cd hng-stage-1
    ```

3.  **Open the `index.html` file in your browser:**
    You can do this by double-clicking the file or right-clicking and selecting "Open with..." your preferred browser. From there, you can navigate to the other pages using the header links.
