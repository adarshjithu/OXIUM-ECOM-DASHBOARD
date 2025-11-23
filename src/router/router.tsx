import Layout from '@/layout/layout';
import type { NavGroup } from '@/layout/types';
import Customers from '@/pages/customers';
import Discount from '@/pages/discount';
import Orders from '@/pages/orders';
import Products from '@/pages/products';
import CustomerView from '@/pages/customerView';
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
} from 'lucide-react';
import { useRoutes } from 'react-router';
import AddProduct from '@/pages/AddProduct';
import CreateDiscount from '@/pages/createDiscount';
import Categories from '@/pages/categories';
import Brands from '@/pages/brands';
import Login from '@/pages/Login';
import Attributes from '@/pages/attributes';
import Collections from '@/pages/collections';
import AddCollection from '@/pages/AddCollection';
import Dashboard from '@/pages/Dashboard';

import CarouselHome from '@/pages/CarouselHome';
import Reviews from '@/pages/reviews';
import AddProductData from '@/pages/AddProductData';
import EditVariant from '@/pages/EditVariant';
import OrderDetails from '@/pages/OrderDetails';

const privateRoutes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        title: '',
        children: [
          {
            title: 'Dashboard',
            path: '/dashboard',
            icon: LayoutGrid,
            index:true,
            element: <Dashboard/>,
          },
        ],
      },
      {
        title: 'General',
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
            title: 'Orders',
            icon: Package,
            path: '/orders',
            element: <Orders />,
          },
          {
            title: 'Carousel',
            icon: Package,
            path: '/carousel',
            element: <CarouselHome/>,
          },

          {
            title: 'Products',
            icon: Tag,
            path: '/products',
            element: <Products />,
          },
          {
            hide: true,
            title: 'Products',
            path: '/products/add',
            element: <AddProduct />,
          },
          {
            hide: true,
            title: 'Products',
            path: '/products/add-product',
            element: <AddProductData />,
          },
          {
            hide: true,
            title: 'Edit Variants',
            path: '/product/edit-variant/:id',
            element: <EditVariant />,
          },

          {
            title: 'Customers',
            icon: Users,
            path: '/customers',
            element: <Customers />,
          },
          {
            hide: true,
            title: 'Customer Detail',
            path: '/customer/:id',
            element: <CustomerView />,
          },
          {
            title: 'Categories',
            icon: ChartColumnStackedIcon,
            path: '/admin/categories',
            element: <Categories />,
          },
          {
            title: 'Collections',
            icon: Layers,
            path: '/admin/collections',
            element: <Collections />,
          },
          {
            hide: true,
            title: 'Collections',
            icon: Layers,
            path: '/collections/add',
            element: <AddCollection />,
          },
          {
            title: 'Brands',
            icon: BookmarkIcon,
            path: '/admin/brands',
            element: <Brands />,
          },
          {
            title: 'Attributes',
            icon: LucideFileDigit,
            path: '/admin/attributes',
            element: <Attributes />,
          },
        

          {
            title: 'Coupons',
            path: '/coupons',
            icon: BadgePercent,
            element: <Discount />,
          },
          {
            hide: true,
            title: 'Create Coupon',
            path: '/create-coupon/:id',
            element: <CreateDiscount />,
          },
          {
            title: 'Reviews',
            icon: LucideFileDigit,
            path: '/admin/reviews',
            element: <Reviews/>,
          },
          {
            title: 'Order Details',
            icon: LucideFileDigit,
            path: '/admin/orders/:orderId',
            element: <OrderDetails/>,
            hide:true
          },

          // {
          //   title: 'Content',
          //   icon: Image,
          //   children: [
          //     {
          //       title: 'Content',
          //       path: '/content',
          //       element: <h1>Content</h1>,
          //     },
          //   ],
          // },
          // {
          //   title: 'Analytics',
          //   icon: ChartColumnBig,
          //   children: [
          //     {
          //       title: 'Analytics',
          //       path: '/analytics',
          //       element: <h1>Analytics</h1>,
          //     },
          //   ],
          // },
        ],
      },
    ],
  },
];

const publicRoutes = [
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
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
