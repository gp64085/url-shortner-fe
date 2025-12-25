import { useState } from "react";
import Button from "../../components/Button";
import { CreateLinkModal } from "../../components/dashboard/CreateLinkModal";
import { LinksTable } from "../../components/dashboard/LinksTable";
import { useLoaderData } from "react-router-dom";
import type { DashboardData } from "./dashboardDataLoader";
import type { UrlsResponse } from "../../api/types/response";
import { usersApi } from "../../api/usersApi";

export default function DashboardPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { urls = [] } = useLoaderData<DashboardData>();

  const [urlData, setUrlData] = useState<UrlsResponse[]>(urls);

  const handleDelete = async (id: string) => {
    const { status } = await usersApi.deleteUrl(id);

    if (status === 200) {
      setUrlData((prev) => prev.filter((url) => url.id !== id));
    }
  };

  const handleCloseModal = (data: UrlsResponse | undefined) => {
    if (data) {
      setUrlData((prev) => [...prev, data]);
    }
    setIsAddDialogOpen(false);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
          <p className="text-gray-500 mt-1">
            Here is what's happening with your links.
          </p>
        </div>
        <Button
          className="py-1.5! px-3!"
          onClick={() => setIsAddDialogOpen(true)}
        >
          + Create New Link
        </Button>

        {/* Create Link Model */}
        <CreateLinkModal isOpen={isAddDialogOpen} onClose={handleCloseModal} />
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <LinksTable data={urlData} onDelete={handleDelete} />
      </div>
    </div>
  );
}
