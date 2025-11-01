const Home = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Bienvenue {user?.firstName} 🍕</h1>
      <p>Vous êtes maintenant connecté à Pizza Pete's.</p>
      <button onClick={handleLogout}>Se déconnecter</button>
    </div>
  );
};

export default Home;
