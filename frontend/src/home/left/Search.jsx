import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import useGetAllUsers from "../../context/useGetAllUsers.jsx";
import useConversation from "../../stateManage/useConversation.js";
import toast from "react-hot-toast";

//use react hot toast for notification popup when no user is found

// we want that as we search any user we get his chat opened and if no user found we get no user found so for that we need all users
const Search = () => {
  const [search, setSearch] = useState("");
  const [allUsers] = useGetAllUsers();
  const { setSelectedConversation } = useConversation();

  const submitHandler = (e) => {
    e.preventDefault();
    if (!search) return;
    const conversation = allUsers.find((user) => {
      return user.name.toLowerCase().includes(search.toLowerCase());
    });
    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
    }else{
      toast.error("User Not Found!")
    }
  };

  return (
    <div className="h-[10vh]">
      <div className="px-6 py-4">
        <form onSubmit={submitHandler}>
          <div className="flex space-x-3">
            <label className="border-[1px] flex items-center gap-2 w-[80%] rounded-lg p-3 bg-slate-900 border-gray-700">
              <input
                className="grow bg-transparent outline-none"
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <button>
              <IoSearch className="text-5xl p-2 hover:bg-gray-600 rounded-full duration-300" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Search;
