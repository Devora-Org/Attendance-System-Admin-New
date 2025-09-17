import React, { useEffect, useState } from "react";
import {
  Clock,
  User,
  AlertCircle,
  Check,
  X,
  Loader,
  Calendar,
  Search,
  Download,
  RefreshCw,
  QrCodeIcon,
} from "lucide-react";
import { FaQrcode as QrCode } from "react-icons/fa";
import { api, getAuthHeaders } from "../../api/apiConfig";
import { toast, Toaster } from "react-hot-toast";

const InternHistory = () => {
    console.log("InternHistory component loaded");
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchAttendanceLogs = async () => {
    try {
      const response = await api.get("/interns", getAuthHeaders());
      const today = new Date().toDateString();
      const logs = response.data
        .filter((i) =>
          i.attendance?.some(
            (a) =>
              new Date(a.date).toDateString() === today &&
              a.status === "Present"
          )
        )
        .map((i) => ({
          traineeId: i.traineeId,
          name: i.traineeName,
          time: new Date().toLocaleTimeString(),
        }));
      setAttendanceLogs(logs);
    } catch (err) {
      console.error("Fetching logs error", err);
      toast.error("Failed to fetch attendance logs", {
        icon: <AlertCircle size={18} />,
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(fetchAttendanceLogs, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredLogs = attendanceLogs.filter(
    (log) =>
      log.traineeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Today's Marked Attendance
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Trainees who have checked in today
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search trainees..."
              className="pl-10 pr-4 py-2 w-full bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            {searchTerm && (
              <button
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setSearchTerm("")}
              >
                <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        {filteredLogs.length > 0 ? (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Trainee ID
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Check-in Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLogs.map((log, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <div className="flex items-center">
                      <QrCode className="h-4 w-4 text-gray-400 mr-2" />
                      {log.traineeId}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-gray-400 mr-2" />
                      {log.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-2" />
                      {log.time}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12">
            {searchTerm ? (
              <>
                <Search className="mx-auto h-12 w-12 text-gray-300" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  No matching records
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search term
                </p>
              </>
            ) : (
              <>
                <Calendar className="mx-auto h-12 w-12 text-gray-300" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  No attendance records
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  No trainees have checked in today
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {filteredLogs.length > 0 && (
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Showing <span className="font-medium">{filteredLogs.length}</span>
            {searchTerm ? " matching" : ""} trainees
          </p>
          {searchTerm && filteredLogs.length !== attendanceLogs.length && (
            <p className="text-sm text-gray-500">
              (Filtered from{" "}
              <span className="font-medium">{attendanceLogs.length}</span>{" "}
              total)
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default InternHistory;
