import { useEffect, useState } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useCouponService } from '@/store/useCoupon';
import { useLocation, useNavigate } from 'react-router';

export default function CreateDiscount() {
  const navigate = useNavigate();
  const { useCreateCoupon, useEditCoupon } = useCouponService();
  const location = useLocation();
  const editData = location.state;
  useEffect(() => {
    if (editData) {
      setFormData({
        ...editData,
        validFrom: editData.validFrom
          ? new Date(editData.validFrom).toISOString().split('T')[0]
          : '',
        validTill: editData.validTill
          ? new Date(editData.validTill).toISOString().split('T')[0]
          : '',
      });
    }
  }, [editData]);

  const { mutate: createCoupon } = useCreateCoupon();
  const { mutate: editCoupon } = useEditCoupon();
  const [formData, setFormData] = useState({
    code: '',
    description: '',
    discountType: '',
    discountValue: '',
    validFrom: '',
    validTill: '',
    minCartValue: '',
    maxDiscountAmount: '',
    usageLimit: {
      total: '',
      perUser: '',
    },
    firstOrderOnly: false,
    isActive: true,
  });

  const handleChange = (field: string, value: any) => {
    if (field.startsWith('usageLimit.')) {
      const key = field.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        usageLimit: {
          ...prev.usageLimit,
          [key]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSave = () => {
    if (editData) {
      const editedData = {
        code: formData.code,
        description: formData.description,
        discountType: formData.discountType,
        discountValue: formData.discountValue,
        validFrom: formData.validFrom,
        validTill: formData.validTill,
        minCartValue: formData.minCartValue,
        maxDiscountAmount: formData.maxDiscountAmount,
        usageLimit: {
          total: formData.usageLimit.total,
          perUser: formData.usageLimit.perUser,
        },
        firstOrderOnly: formData.firstOrderOnly,
        isActive: formData.isActive,
      };
      editCoupon({ id: editData?._id, data: editedData });
      navigate('/coupons');
    } else {
      navigate('/coupons');
      createCoupon(formData);
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/coupons" className="capitalize">
                Coupons
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="capitalize text-[#845C04] bg-[#FFF9E7] px-3 py-1 rounded-sm">
                Create Coupon
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="rounded-md px-5 py-2 border-[#EBEBEB]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white rounded-md px-5 py-2 hover:bg-[#0f2c7d]"
          >
            Save
          </Button>
        </div>
      </div>

      <section className="bg-[#F5F5F5] rounded-md p-6 mb-6">
        <h2 className="font-medium text-base mb-4">Basic details</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <Label htmlFor="code" className="font-normal text-sm mb-1">
              Code
            </Label>
            <Input
              id="code"
              placeholder="Enter"
              value={formData.code}
              onChange={(e) => handleChange('code', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="description" className="font-normal text-sm mb-1">
              Description
            </Label>
            <textarea
              id="description"
              placeholder="Enter"
              className="w-full border border-[#E4E4E7] bg-white rounded-md p-2"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="discountType" className="font-normal text-sm mb-1">
              Discount Type
            </Label>
            <Select
              value={formData.discountType}
              onValueChange={(value) => handleChange('discountType', value)}
            >
              <SelectTrigger id="discountType">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Percentage</SelectItem>
                <SelectItem value="amount">Amount</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="discountValue" className="font-normal text-sm mb-1">
              Discount Value
            </Label>
            <Input
              id="discountValue"
              placeholder="Enter"
              value={formData.discountValue}
              onChange={(e) => handleChange('discountValue', e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="validFrom" className="font-normal text-sm mb-1">
              Valid From
            </Label>
            <Input
              type="date"
              id="validFrom"
              placeholder="Enter"
              value={formData.validFrom}
              onChange={(e) => handleChange('validFrom', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="validTill" className="font-normal text-sm mb-1">
              Valid To
            </Label>
            <Input
              id="validTill"
              type="date"
              placeholder="Enter"
              value={formData.validTill}
              onChange={(e) => handleChange('validTill', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Advanced Settings */}
      <section className="bg-[#F5F5F5] rounded-md p-6">
        <h2 className="font-medium text-base mb-4">Advanced settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <Label htmlFor="minCartValue" className="font-normal text-sm mb-1">
              Minimum Cart Value
            </Label>
            <Input
              id="minCartValue"
              placeholder="Enter"
              value={formData.minCartValue}
              onChange={(e) => handleChange('minCartValue', e.target.value)}
            />
          </div>
          <div>
            <Label
              htmlFor="maxDiscountAmount"
              className="font-normal text-sm mb-1"
            >
              Maximum Discount Amount
            </Label>
            <Input
              id="maxDiscountAmount"
              placeholder="Enter"
              value={formData.maxDiscountAmount}
              onChange={(e) =>
                handleChange('maxDiscountAmount', e.target.value)
              }
            />
          </div>
          <div>
            <Label className="font-normal text-sm mb-1">
              Usage Limit (Total)
            </Label>
            <Input
              placeholder="Enter total limit"
              value={formData.usageLimit.total}
              onChange={(e) => handleChange('usageLimit.total', e.target.value)}
            />
          </div>
          <div>
            <Label className="font-normal text-sm mb-1">
              Usage Limit (Per User)
            </Label>
            <Input
              placeholder="Enter per user limit"
              value={formData.usageLimit.perUser}
              onChange={(e) =>
                handleChange('usageLimit.perUser', e.target.value)
              }
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex items-center gap-2">
            <Switch
              id="firstOrderOnly"
              checked={formData.firstOrderOnly}
              onCheckedChange={(value) => handleChange('firstOrderOnly', value)}
            />
            <Label
              htmlFor="firstOrderOnly"
              className="font-normal text-sm mb-1"
            >
              First Order Only
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              id="isActive"
              checked={formData.isActive}
              onCheckedChange={(value) => handleChange('isActive', value)}
            />
            <Label htmlFor="isActive" className="font-normal text-sm mb-1">
              Active/Inactive
            </Label>
          </div>
        </div>
      </section>
    </div>
  );
}
