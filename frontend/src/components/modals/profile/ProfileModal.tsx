import { useState, type ChangeEvent } from "react";
import PasswordInput from "../../inputs/PasswordInput";
import ProfileModalBtns from "./ProfileModalBtns";

const ProfileModal = ({ modalId }: { modalId: string }) => {
  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log(name, value);
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <dialog
        id={modalId}
        className="modal absolute m-auto w-[min(94vw,480px)] rounded-[24px] border border-[#e7ebe5] bg-white p-6 text-[#26332c] shadow-[0_24px_80px_-30px_rgba(20,40,28,.35)] backdrop:bg-[#17211e]/35 dark:border-gray-700 dark:bg-[#19221e] dark:text-white sm:p-8"
      >
        <div className="space-y-5">
          <h3 className="text-center text-2xl font-semibold tracking-[-.04em] text-[#1c2922] dark:text-white">
            Change Your Password
          </h3>
          <div className="flex flex-col gap-y-3">
            <PasswordInput
              value={passwords.oldPassword}
              name="oldPassword"
              onChange={handleChange}
              placeholder="Enter the old password"
            />
            <PasswordInput
              value={passwords.newPassword}
              name="newPassword"
              onChange={handleChange}
              placeholder="Enter the new password"
            />
            <div className="flex gap-5">
              <ProfileModalBtns
                passwords={passwords}
                setPasswords={setPasswords}
              />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ProfileModal;
