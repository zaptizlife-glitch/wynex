import { Link } from "react-router-dom";
import { Container } from "../components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl font-bold">This page doesn’t exist</h1>
      <p className="mt-3 text-slate">The link may be old or mistyped. All current courses are listed under career sectors.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/programs" className="btn-primary">See career sectors</Link>
        <Link to="/" className="btn-secondary">Go to home</Link>
      </div>
    </Container>
  );
}
