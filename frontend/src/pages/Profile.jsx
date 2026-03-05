import DashboardLayout from "../layouts/DashboardLayout";

function Profile() {

  const token = localStorage.getItem("token");

  let user = null;

  try {

    if (token) {

      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      user = payload;

    }

  } catch (error) {

    console.error("Invalid token");

  }

  if (!user) {

    return (
      <DashboardLayout>
        <div className="text-center mt-20">
          <h2 className="text-xl font-semibold">
            Profile not available
          </h2>
        </div>
      </DashboardLayout>
    );

  }

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Profile
      </h1>

      <div className="bg-white shadow rounded-lg p-6 w-96">

        <p className="mb-3">
          <strong>Email:</strong> {user.sub}
        </p>

        <p className="mb-3">
          <strong>Role:</strong> {user.role}
        </p>

      </div>

    </DashboardLayout>

  );

}

export default Profile;