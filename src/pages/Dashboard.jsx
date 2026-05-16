import MainLayout from "../Components/Mainlayout";

const Dashboard = () => {
  return (
    <MainLayout>

      <div className="grid grid-cols-4 gap-5">


        <div className="bg-white p-5 rounded-xl shadow">
          Total Revenue
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          Invoices
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          Clients
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          Expenses in details
        </div>

      </div>

    </MainLayout>
  );
};

export default Dashboard;