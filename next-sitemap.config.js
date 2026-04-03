// next-sitemap.config.js

/**
 * @type {import('next-sitemap').IConfig}
 */
module.exports = {
  siteUrl: 'https://www.yourdomain.com',
  generateRobotsTxt: true, // (optional)
  // ...other options
  exclude: ['/404'],
  // Add product and blog routes
  additionalPaths: async (config) => {
    const paths = [];
    const products = ['/products']; // Change to your actual product routes
    const blogs = ['/blogs']; // Change to your actual blog routes

    products.forEach((product) => {
      paths.push(product);
    });
    blogs.forEach((blog) => {
      paths.push(blog);
    });

    return paths;
  }
};