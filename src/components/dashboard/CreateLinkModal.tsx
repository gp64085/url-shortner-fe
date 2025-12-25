import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type FunctionComponent,
} from "react";
import Input from "../Input";
import Button from "../Button";
import { Modal } from "../Modal";
import { usersApi } from "../../api/usersApi";
import type { UrlsResponse } from "../../api/types/response";

interface CreateLinkModalProps {
  isOpen: boolean;
  onClose: (data?: UrlsResponse) => void;
}

export const CreateLinkModal: FunctionComponent<CreateLinkModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    originalUrl: "",
    shortCode: "",
    title: "",
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { status, data: response } = await usersApi.createShortenUrl(
      formData
    );

    if (status === 201) {
      onClose(response.data);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <Modal title="Create New Link" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="p-6 w-full flex flex-col gap-4">
        <div>
          <label
            htmlFor="originalUrl"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Destination URL
          </label>
          <Input
            name="originalUrl"
            type="url"
            placeholder="https://example.com/very-long-url"
            value={formData.originalUrl}
            onChange={handleInputChange}
            autoFocus
            required
          />
        </div>
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Title
          </label>
          <Input
            name="title"
            placeholder="eg. Shopping Website"
            value={formData.title}
            onChange={handleInputChange}
          />
        </div>

        <div className="border-t border-gray-100 pt-4 mt-2">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-sm text-blue-600 font-medium flex items-center gap-2 hover:underline cursor-pointer"
          >
            {showAdvanced ? "Hide Advance" : "Show Advance"}
          </button>
          {/* Advance Opton */}
          {showAdvanced && (
            <div>
              <label
                htmlFor="shortCode"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Short Code
              </label>
              <Input
                name="shortCode"
                placeholder="eg. shopping"
                value={formData.shortCode}
                onChange={handleInputChange}
              />
            </div>
          )}
        </div>
        <div className="flex justify-end gap-4 mt-4">
          <Button type="button" varient="secondary" onClick={() => onClose()}>
            Cancel
          </Button>
          <Button type="submit">Create Link</Button>
        </div>
      </form>
    </Modal>
  );
};
