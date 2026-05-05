import React, { useEffect, useState } from "react";
import { getNotfications, markAllAsReadApi } from "../Services/userDataService";
import { FaCheckDouble, FaCheck } from "react-icons/fa6";
import { IoIosNotificationsOff } from "react-icons/io";import toast from "react-hot-toast";
``

export default function Notifications() {
  const [notification, setNotification] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const handleMarkAllRead = async () => {
  const res = await markAllAsReadApi();
  if (res.success) {
    setNotification(prev => prev.map(n => ({ ...n, isRead: true })));
    toast.success("All notifications marked as read");
  }
};

  useEffect(() => {
  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await getNotfications();
      
      if (res?.success) {
        setNotification(res.data?.notifications || []);
      } else {
        console.error("Failed to fetch notifications");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchNotifications();
}, []);

  const filteredData = notification.filter((n) =>
    filter === "all" ? true : !n.isRead,
  );

  return (
    <div className="w-full min-h-screen pt-20">
      <div className="container mx-auto px-4">
        <div className="w-full bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 md:p-12 border-b border-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
                Notifications
              </h1>
              <p className="text-gray-400 mt-2 text-sm">
                Realtime updates for likes, comments, shares, and follows.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-gray-50 text-gray-500 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all text-xs shadow-sm cursor-pointer"
            onClick={handleMarkAllRead}>
              <FaCheckDouble className="text-gray-400 "/>
              Mark all as read
            </button>
          </div>

          <div className="px-8 md:px-12 py-6 flex gap-4">
            {["all", "unread"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-10 py-2.5 rounded-full cursor-pointer text-sm font-bold transition-all capitalize ${
                  filter === t
                    ? "bg-[#003594] text-white shadow-md"
                    : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="px-4 md:px-12 pb-12">
            {loading ? (
              <div className="animate-pulse space-y-8 py-10">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-20 bg-gray-50 rounded-2xl w-full"
                  ></div>
                ))}
              </div>
            ) : filteredData.length > 0 ? (
              <div className="divide-y divide-gray-50">
                {filteredData.map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col md:flex-row md:items-center justify-between py-8 group transition-all"
                  >
                    <div className="flex items-center gap-6">
                      <div className="relative shrink-0">
                        <img
                          src={
                            item.fromUser?.photo || "https://i.pravatar.cc/150"
                          }
                          className="w-16 h-16 rounded-full border-2 border-white shadow-sm object-cover"
                          alt="user"
                        />
                        {!item.isRead && (
                          <span className="absolute top-0 right-0 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></span>
                        )}
                      </div>
                      <div>
                        <p className="text-[#1b2559] text-lg">
                          <span className="font-bold">
                            {item.fromUser?.name}
                          </span>{" "}
                          {item.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-12 mt-4 md:mt-0 ml-20 md:ml-0">
                      <span className="text-sm text-gray-400 font-medium">
                        5 hours ago
                      </span>
                      <div className="flex items-center gap-2 min-w-[80px]">
                        <FaCheck
                          className={`size-4 ${
                            item.isRead ? "text-green-500" : "text-gray-200"
                          }`}
                        />
                        <span
                          className={`text-sm font-bold ${
                            item.isRead ? "text-green-500" : "text-gray-300"
                          }`}
                        >
                          {item.isRead ? "Read" : "Unread"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                  <IoIosNotificationsOff className="size-10 text-blue-200" />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold text-[#1b2559] mb-3">
                  {filter === "unread"
                    ? "No Unread Notifications"
                    : "No Notifications Yet"}
                </h3>
                <p className="text-gray-400 text-sm max-w-sm mx-auto ">
                  {filter === "unread"
                    ? "You're all caught up! We'll notify you when something new arrives."
                    : "Your notification feed is empty. Interact with others to see updates here!"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
