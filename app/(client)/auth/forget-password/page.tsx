import ForgetPassword from "./components/ForgetPassword";
import CheckMail from "./components/CheckEmail";
import SetNewPassword from "./components/SetNewPassword";
import PasswordIsReset from "./components/PasswordIsReset";

export default async function page({
  searchParams,
}: {
  searchParams: Promise<{ type: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const type = params.type;

  console.log(params);
  return (
    <section className="mt-16 min-h-[calc(100svh-4rem)] flex flex-col items-center  justify-center h-full w-full ">
      {/* {JSON.stringify(params)} */}
      {type == undefined ? (
        <ForgetPassword />
      ) : type === "check-mail" ? (
        <CheckMail />
      ) : type === "set-newPassword" ? (
        <SetNewPassword />
      ) : type === "password-reset" ? (
        <PasswordIsReset />
      ) : (
        ""
      )}
    </section>
  );
}
