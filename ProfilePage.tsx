import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "../auth/useAuth";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState(user?.profile?.bio ?? user?.bio ?? "");
  const [location, setLocation] = useState(user?.profile?.location ?? user?.location ?? "");
  const [skills, setSkills] = useState((user?.profile?.skills ?? user?.skills ?? []).join(", "));
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setName(user?.name ?? "");
    setBio(user?.profile?.bio ?? user?.bio ?? "");
    setLocation(user?.profile?.location ?? user?.location ?? "");
    setSkills((user?.profile?.skills ?? user?.skills ?? []).join(", "));
  }, [user]);

  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      await updateProfile({ name, bio, location, skills: skills.split(",").map(s => s.trim()).filter(Boolean) });
      setMessage("Your profile has been updated.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not update profile."); }
    finally { setBusy(false); }
  }

  return <main className="page form-page">
    <h1>Your profile</h1>
    <p>{user?.email}</p>
    <form onSubmit={submit}>
      <label>Name<input value={name} onChange={e => setName(e.target.value)} required /></label>
      <label>Bio<textarea value={bio} onChange={e => setBio(e.target.value)} rows={4} /></label>
      <label>Location<input value={location} onChange={e => setLocation(e.target.value)} /></label>
      <label>Skills (separate with commas)<input value={skills} onChange={e => setSkills(e.target.value)} placeholder="HTML, CSS, JavaScript" /></label>
      {message && <p className="success">{message}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={busy}>{busy ? "Saving..." : "Save profile"}</button>
    </form>
  </main>;
}
