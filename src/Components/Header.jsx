const Header = () => {
  return (
    <div className="bg-white p-4 shadow flex justify-between">
      
      <input
        type="text"
        placeholder="Search..."
        className="border rounded-lg px-4 py-2 w-80"
      />

      <div>
        Admin
      </div>

    </div>
  );
};

export default Header;