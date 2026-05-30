import React, {
  useState
} from "react";

import Sidebar from
"../components/layout/Sidebar";

import Topbar from
"../components/layout/Topbar";

import MobileSidebar from
"../components/layout/MobileSidebar";

const DashboardLayout = ({
  children
}) => {

  const [open,
  setOpen] =
  useState(false);

  return (

    <div className="
      min-h-screen
      text-[#111827]
    ">

      {/* DESKTOP */}

      <div className="
        hidden
        lg:block
      ">
        <Sidebar />
      </div>

      {/* MOBILE */}

      <MobileSidebar
        open={open}
        setOpen={setOpen}
      />

      {/* MAIN */}

      <main className="
        lg:ml-[280px]
      ">

        <Topbar
          setOpen={setOpen}
        />

        <div className="
          p-6
          lg:p-8
        ">

          {children}

        </div>

      </main>

    </div>

  );
};

export default DashboardLayout;