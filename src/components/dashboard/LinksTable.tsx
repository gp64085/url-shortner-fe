import type { FunctionComponent } from "react";
import { GrEdit } from "react-icons/gr";
import { MdDeleteForever } from "react-icons/md";
import { API_BASE_URL } from "../../constants";
import type { UrlsResponse } from "../../api/types/response";

interface LinksTableProps {
  data: UrlsResponse[];
  onDelete: (id: string) => void
}

export const LinksTable: FunctionComponent<LinksTableProps> = ({ data, onDelete }) => {
  const handleDelete = async (id: string) => {
    const isConfirmed = confirm("Are you sure you want to delete this link?");

    if(isConfirmed) {
      onDelete(id);
    }
  };

  return (
    <div className="overflow-x-auto bg-white border-x border-b border-gray-100 rounded-b-xl">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-50/50 text-sm uppercase font-semibold text-gray-500">
          <tr>
            <th className="px-6 py-4">Short Link</th>
            <th className="px-6 py-4">Original URL</th>
            <th className="px-6 py-4">Title</th>
            <th className="px-6 py-4">Created At</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((link) => (
            <tr className="hover:bg-bue-50/30 transition-colors group" key={link.id}>
              <td className="px-6 py-4 font-medium text-blue-600">
                <div className="flex items-center gap-2">
                  <a href={`${API_BASE_URL}/urls/${link.shortCode}`} target="_blank" className="hover:underline">
                    {link.shortCode}
                  </a>
                  <button
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-blue-600"
                    title="Copy"
                  >
                    📋
                  </button>
                </div>
              </td>
              <td
                className="px-6 py-4 max-w-xs truncate text-gray-500"
                title={link.targetUrl}
              >
                {link.targetUrl}
              </td>
              <td
                className="px-6 py-4 max-w-xs truncate text-gray-500"
                title={link.title}
              >
                {link.title}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                {link.createdAt}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition opacity">
                  <GrEdit className="p-1 h-7 w-7 hover:text-blue-600 cursor-pointer" />
                  <MdDeleteForever className="p-1 h-7 w-7 hover:text-red-600 cursor-pointer" onClick={() => handleDelete(link.id)}/>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
