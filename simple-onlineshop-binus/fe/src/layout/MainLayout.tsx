import { Outlet } from "react-router";
import TopBar from "../components/topbar/TopBar";

export default function MainLayout() {
  return (
    <>
      <div className="flex flex-col justify-between min-h-screen">
        <div>
          <TopBar></TopBar>
          <div className="max-w-[1280px] lg:px-6 max-lg:px-6 mx-auto">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}
