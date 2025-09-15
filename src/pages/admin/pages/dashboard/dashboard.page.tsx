import { userAtom } from "@/_app/common/store/user.store";
import { Title } from "@mantine/core";
import axios from "axios";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import Chart from "react-apexcharts";


const AdminDashboardPage = () => {
  const [data, setData] = useState<any>([]);
  const [_user] = useAtom(userAtom);
  useEffect(() => {
    const months = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    if (!_user) {
      return;
    }

    axios
      .get(
        "https://api.reel-recruits.com/dashboard/application-summary"
      )
      .then((res) => {
        for (let i = 0; i < res.data.length; i++) {
          months[res.data[i]?._id?.month - 1] = res.data[i]?.applicants;
        }
        setData(months);
      });
  }, [_user]);

  const [options] = useState({
    chart: {
      id: "apexchart-example",
    },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
    },
  });
  return (
    <>
      <Title order={4}>Admin Dashboard</Title>

      {/* <p className="text-red-400">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestiae
        harum, vitae eaque molestias quae et excepturi, dolorum sed quas aperiam
        ullam deserunt, illum earum. Dicta impedit deserunt ad nesciunt maxime!
      </p> */}

      <div className="w-full">
        <Chart
          options={options}
          series={[
            {
              name: "Number of Applications",
              data,
            },
          ]}
          type="area"
          width="100%"
          height={420}
        />
      </div>
    </>
  );
};

export default AdminDashboardPage;
