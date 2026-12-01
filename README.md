# new_portfolio
# Portfolio
![image](https://github.com/user-attachments/assets/bbaa086f-203d-4f7a-b0ff-cf2723e93a23)


This is a portfolio website created using HTML, CSS, and JavaScript. It showcases various sections including Home, About Me, Extracurricular, Projects, and Contact Me. The portfolio has also been deployed and is live on Netlify for easy viewing.

## Sections

The portfolio consists of the following sections:

- Home
- About Me
  - Skills
  - Education
  - Experience
- Extracurricular
- Projects
- Contact Me

## Color Theme Changes

The portfolio features color theme changes to enhance the visual appeal. Multiple color options have been implemented to provide customization options for the users.

## Live Deployment

The portfolio is live and can be accessed on Netlify using the following link:

[Live Portfolio](https://anamika005.netlify.app/)

## Usage

To use or contribute to this portfolio project, follow these steps:

1. Clone the repository: `git clone https://github.com/anamika8076/my_website`
2. Navigate to the project directory: `cd my_website`
3. Open the `index.html` file in your preferred browser to view the portfolio locally.

## License

This portfolio project is licensed under the [MIT License](LICENSE).

**Deploying to Netlify**
- **Overview**: This is a static site; Netlify can deploy it directly from this GitHub repository.
- **Netlify UI**: In Netlify, choose "New site from Git" → connect your GitHub account → select the `anamika8076/my_website` repository → pick the `main` branch. Set the **Build command** to empty and **Publish directory** to `.` (project root). Then deploy.
- **Netlify CLI (optional)**: Install the CLI and deploy from your machine:

```
npm install -g netlify-cli
netlify login
netlify init    # follow prompts to link or create a site
netlify deploy --dir=. --prod
```
- **Config file**: A minimal `[build]` config is included in [netlify.toml](netlify.toml) to ensure Netlify publishes the project root.

- **Continuous deploy**: Once the site is connected to Git, Netlify will automatically deploy on pushes to `main`.
