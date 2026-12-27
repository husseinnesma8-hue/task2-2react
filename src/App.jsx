import ProfileCard from "./Components/ProfileCard";
import website from "./assets/website.jpeg"
import Notification from "./Components/Notification";
import Admin from "./Components/Admin";

export default function App() {
  return (
    <>
      <p className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 text-4xl font-bold m-7 ">DashBoard</p>
      <ProfileCard name="Educational Website" image={website} info=" we build easy website to help children to learn in easy and fun way" />
      < Notification />
      <Admin />
    </>
  )
}
