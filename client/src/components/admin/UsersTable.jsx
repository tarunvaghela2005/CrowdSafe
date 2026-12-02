import { useTranslation } from "react-i18next";

function UsersTable({
    users,
    changeRole,
    deleteUser
}) {

    const { t } = useTranslation();

    return (

        <div>

            <h2 className="text-2xl font-bold mt-8 mb-4">
                👥 {t("manageUsers")}
            </h2>


            <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr className="text-left">

                            <th className="p-4">
                                {t("name")}
                            </th>

                            <th className="p-4">
                                {t("email")}
                            </th>

                            <th className="p-4">
                                {t("role")}
                            </th>

                            <th className="p-4">
                                {t("actions")}
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {
                            users.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center p-5"
                                    >
                                        {t("noUsersFound")}
                                    </td>

                                </tr>

                            ) : (

                                users.map(user => (

                                    <tr
                                        key={user._id}
                                        className="border-b hover:bg-gray-50"
                                    >

                                        <td className="p-4">
                                            {user.name}
                                        </td>


                                        <td className="p-4">
                                            {user.email}
                                        </td>


                                        <td className="p-4">

                                            <span
                                                className={
                                                    user.role === "admin"
                                                        ?
                                                        "bg-purple-100 text-purple-700 px-3 py-1 rounded-full"
                                                        :
                                                        "bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                                                }
                                            >

                                                {t(user.role)}

                                            </span>

                                        </td>


                                        <td className="p-4">

                                            <div className="flex gap-2">

                                                <button
                                                    className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                                                    onClick={() =>
                                                        changeRole(
                                                            user._id,
                                                            user.role
                                                        )
                                                    }
                                                >
                                                    🔄 {t("changeRole")}
                                                </button>


                                                <button
                                                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                                                    onClick={() =>
                                                        deleteUser(
                                                            user._id
                                                        )
                                                    }
                                                >
                                                    🗑 {t("delete")}
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default UsersTable;