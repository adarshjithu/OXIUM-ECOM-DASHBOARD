import Layout from "@/layout/layout";
import type { NavGroup } from "@/layout/types";
import Customers from "@/pages/customers";
import Discount from "@/pages/discount";
import Orders from "@/pages/orders";
import Products from "@/pages/products";
import CustomerView from "@/pages/customerView";
import {
  LayoutGrid,
  Package,
  Tag,
  BadgePercent,
  Image,
  ChartColumnBig,
  ChartColumnStackedIcon,
  BookmarkIcon,
  Users,
  Layers,
  LucideFileDigit,
} from "lucide-react";
import { useRoutes } from "react-router";
import AddProduct from "@/pages/AddProduct";
import CreateDiscount from "@/pages/createDiscount";
import Categories from "@/pages/categories";
import Brands from "@/pages/brands";
import Login from "@/pages/Login";
import Attributes from "@/pages/attributes";
import Collections from "@/pages/collections";
import AddCollection from "@/pages/AddCollection";

const privateRoutes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        title: "",
        children: [
          {
            title: "Dashboard",
            path: "/payment",
            icon: LayoutGrid,
            element: <h1>ddwe</h1>,
          },
        ],
      },
      {
        title: "General",
        children: [
          // {
          //   title: "orders",
          //   icon: Package,
          //   children: [
          //     {
          //       title: "Orders",
          //       path: "/orders",
          //       element: <Orders />,
          //     },
          //     // {
          //     //   hide: true,
          //     //   title: 'Post Detail',
          //     //   path: '/post/:postId',
          //     //   element:<>sw</>
          //     // }
          //   ],
          // },
          {
            title: "Orders",
            icon: Package,
            path: "/orders",
            element: <Orders />,
          },
          {
            title: "Products",
            icon: Tag,
            children: [
              {
                title: "Products",
                path: "/products",
                element: <Products />,
              },
              {
                hide: true,
                title: "Products",
                path: "/products/add",
                element: <AddProduct />,
              },
            ],
          },
          {
            title: "Customers",
            icon: Users,
            path: "/customers",
            element: <Customers />,
          },
          {
            hide: true,
            title: "Customer Detail",
            path: "/customer/:id",
            element: <CustomerView />,
          },
          {
            title: "Categories",
            icon: ChartColumnStackedIcon,
            path: "/admin/categories",
            element: <Categories />,
          },
          {
            title: "Collections",
            icon: Layers,
            path: "/admin/collections",
            element: <Collections />,
          },
          {
            hide: true,
            title: "Collections",
            icon: Layers,
            path: "/collections/add",
            element: <AddCollection />,
          },
          {
            title: "Brands",
            icon: BookmarkIcon,
            path: "/admin/brands",
            element: <Brands />,
          },
          {
            title: "Attributes",
            icon: LucideFileDigit,
            path: "/admin/attributes",
            element: <Attributes />,
          },

          {
            title: "Discount",
            icon: BadgePercent,
            children: [
              {
                title: "Discount",
                path: "/discount",
                element: <Discount />,
              },
              {
                hide: true,
                title: "Create Discount",
                path: "/create-discount",
                element: <CreateDiscount />,
              },
            ],
          },
          {
            title: "Content",
            icon: Image,
            children: [
              {
                title: "Content",
                path: "/content",
                element: <h1>Content</h1>,
              },
            ],
          },
          {
            title: "Analytics",
            icon: ChartColumnBig,
            children: [
              {
                title: "Analytics",
                path: "/analytics",
                element: <h1>Analytics</h1>,
              },
            ],
          },
        ],
      },
    ],
  },
];

const publicRoutes = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <div>Register</div>,
  },
];

export const DashboardRoutes = (): NavGroup[] => {
  return privateRoutes[0].children;
};

export const AppRoutes = () => {
  const routes = useRoutes([...privateRoutes, ...publicRoutes]);
  return routes;
};
