import { useEffect } from "react";
import { useNavigate } from "react-router";

/** Client-side alias redirect that stays quiet during static prerendering. */
export default function ClientRedirect({ to }) {
  const navigate = useNavigate();
  useEffect(() => navigate(to, { replace: true }), [navigate, to]);
  return null;
}
