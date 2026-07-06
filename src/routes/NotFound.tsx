import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="container">
      <h1 className="page-title">Page Not Found</h1>
      <p className="text-lead">
        The page you tried to reach isn’t available. Use the navigation above to continue exploring FaviTech.
      </p>
      <Link to="/">Back to home</Link>
    </section>
  );
}

export default NotFound;
