import '../styles/Loader.css';

function Loader({ label = 'Loading...' }) {
  return (
    <div className="loader-wrap">
      <div className="loader-orb" />
      <p>{label}</p>
    </div>
  );
}

export default Loader;
