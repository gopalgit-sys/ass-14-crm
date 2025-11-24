import { useState, useEffect } from "react";
import Api from "../Api";
import CustomerForm from "../components/customerForm";

function CustomerList() {
    const [customers, setCustomers] = useState([]);
    const [edit, setEdit] = useState(null);
    const [editData, setEditData] = useState({ name: "", email: "", phone:"" });

    const load = async () => {
        const res = await Api.get("/customer/get");
        setCustomers(res.data);
    };

    useEffect(() => {
        load();
    }, []);

    const remove = async (id) => {
        await Api.delete(`/customer/delete/${id}`);
        load();
    };

    const update = async (id) => {
        await Api.put(`/customer/update/${id}`, editData);
        setEdit(null);
        load();
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6"> 
        {/* Customer Form */}
        <div>
        <CustomerForm reload={load} />
        </div>
         {/* Customer List */}
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-6">
            <h2 className="text-3xl font-bold text-red-500 mb-6 text-center">
            Customers</h2>
        <table className="w-full border-collapse">
        <thead>
            <tr className="bg-sky-200 text-left">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone No.</th>
                <th className="p-3 text-center">Actions</th>
            </tr>
        </thead>

        <tbody>
            {customers.map((c) => (
            <tr key={c._id}
                className="border-b hover:bg-gray-50 transition">
                {edit === c._id ? 
                (<>
                {/* Edit Mode */}
                <td className="p-3">
                    <input
                        defaultValue={c.name}
                        className="w-full border border-gray-300 p-2 rounded-lg"
                        onChange={(e) =>setEditData({...editData,name: e.target.value,})}/>
                </td>
                <td className="p-3">
                    <input
                        defaultValue={c.email}
                        className="w-full border border-gray-300 p-2 rounded-lg"
                        onChange={(e) =>setEditData({...editData,email: e.target.value,})}/>
                </td>
                <td className="p-3">
                    <input
                        defaultValue={c.phone}
                        className="w-full border border-gray-300 p-2 rounded-lg"
                        onChange={(e) =>setEditData({...editData,phone: e.target.value,})}/>
                </td>
                <td className="p-3 text-center">
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg mr-2 hover:bg-green-700"
                        onClick={() => update(c._id)}>
                        Save
                </button>
                <button className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
                        onClick={() => setEdit(null)}>
                        Cancel
                </button>
                </td>
                </> ) : (
                <>
                {/* Display Mode */}
                <td className="p-3 text-gray-800">{c.name}</td>
                <td className="p-3 text-gray-800">{c.email}</td>
                <td className="p-3 text-gray-800">{c.phone}</td>
                <td className="p-3 text-center">
                <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg mr-2 hover:bg-yellow-600"
                    onClick={() => {
                    setEdit(c._id); setEditData({ name: c.name, email: c.email, phone: c.phone });}}>
                    Edit
                </button>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                    onClick={() => remove(c._id)}>
                    Delete
                </button>
                </td>
                </>)}
                </tr>
                ))}
        </tbody>
        </table>
        </div>
        </div>
    );
}

export default CustomerList;
