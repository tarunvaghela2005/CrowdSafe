import ProfileForm from "../components/profile/ProfileForm";

function ProfilePage() {

    return (

        <div className="min-h-screen bg-gray-100 py-8 px-4">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    My Profile
                </h1>

                <ProfileForm />

            </div>

        </div>

    );

}

export default ProfilePage;