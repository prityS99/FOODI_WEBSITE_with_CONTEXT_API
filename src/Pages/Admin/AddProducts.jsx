// import { useEffect, useContext, useState } from "react";
// import { Box, Button, InputLabel, Typography, MenuItem, Select, FormHelperText } from "@mui/material";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { useParams, useNavigate } from "react-router-dom";
// import { toast } from "sonner";
// import Dynamicinput from "../../Components/Dynamicinput";
// // import { toBase64 } from "../../Components/Hooks/Utils/Helper.JS";
// import ProductContext from "../../Components/Hooks/Context/product/ProductProvider";

// const schema = yup.object().shape({
//   title: yup
//     .string()
//     .required("Product name is required")
//     .matches(/^[A-Za-z0-9\s]+$/, "Only letters, numbers & spaces allowed"),
//   price: yup
//     .number()
//     .typeError("Price must be a number")
//     .positive("Price must be greater than 0")
//     .required("Price is required"),
//   description: yup
//     .string()
//     .required("Description is required")
//     .min(10, "Description should be at least 10 characters"),
//   category: yup.string().required("Category is required"),
//   chef: yup.string().required("Chef is required"),
// });

// const categories = ["Arabian", "Indian", "Mexican"];
// const chefList = ["Chef A", "Chef B", "Chef C"];

// const AddProduct = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const { addProduct, updateProduct, products, getProducts } =
//     useContext(ProductContext);

//   const [preview, setPreview] = useState(null);

//   const {
//     handleSubmit,
//     reset,
//     setValue,
//     control,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       title: "",
//       description: "",
//       category: "",
//       price: "",
//       chef: "",
//       image: null,
//     },
//   });

//   useEffect(() => {
//     if (id) {
//       if (products.length === 0) {
//         getProducts();
//       }
//       const product = products.find((p) => String(p.id) === String(id));
//       if (product) {
//         reset(product);
//         if (product.image) {
//           setPreview(product.image);
//         }
//       }
//     }
//   }, [id, products, reset, getProducts]);

//   const onSubmit = async (data) => {
//     try {
//       let base64img = "";
//       if (data.image && data.image instanceof File) {
//         base64img = await toBase64(data.image);
//       }

//       const finalData = {
//         title: data.title,
//         description: data.description,
//         category: data.category,
//         price: data.price,
//         chef: data.chef,
//         image: base64img || data.image || null,
//       };

//       if (id) {
//         await updateProduct(id, finalData);
//         toast.success("✅ Product Updated Successfully");
//       } else {
//         await addProduct(finalData);
//         toast.success("✅ Product Added Successfully");
//       }

//       navigate("/admin/product");
//     } catch (error) {
//       console.error("Error saving product:", error);
//       toast.error("Failed to save product");
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setValue("image", file, { shouldValidate: true });
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   return (
//     <Box
//       component="form"
//       onSubmit={handleSubmit(onSubmit)}
//       sx={{
//         backgroundColor: "#60b1ebff",
//         display: "flex",
//         flexDirection: "column",
//         gap: 2,
//         p: 2,
//         borderRadius: 2,
//       }}
//     >
//       <Typography variant="h5" mb={2}>
//         {id ? "Update Product" : "Add New Product"}
//       </Typography>

//       {/* Product Name */}
//       <Dynamicinput
//         name="title"
//         label="Product Name"
//         control={control}
//         errors={errors}
//       />

//       {/* Description */}
//       <Dynamicinput
//         name="description"
//         label="Description"
//         control={control}
//         errors={errors}
//         multiline
//         rows={3}
//       />

//       {/* Category Dropdown */}
//       <Controller
//         name="category"
//         control={control}
//         render={({ field }) => (
//           <Box>
//             <InputLabel>Category</InputLabel>
//             <Select {...field} fullWidth>
//               {categories.map((cat) => (
//                 <MenuItem key={cat} value={cat}>
//                   {cat}
//                 </MenuItem>
//               ))}
//             </Select>
//             {errors.category && (
//               <FormHelperText error>{errors.category.message}</FormHelperText>
//             )}
//           </Box>
//         )}
//       />

//       {/* Chef Dropdown */}
//       <Controller
//         name="chef"
//         control={control}
//         render={({ field }) => (
//           <Box>
//             <InputLabel>Chef</InputLabel>
//             <Select {...field} fullWidth>
//               {chefList.map((chef) => (
//                 <MenuItem key={chef} value={chef}>
//                   {chef}
//                 </MenuItem>
//               ))}
//             </Select>
//             {errors.chef && (
//               <FormHelperText error>{errors.chef.message}</FormHelperText>
//             )}
//           </Box>
//         )}
//       />

//       {/* Price */}
//       <Dynamicinput
//         name="price"
//         label="Price"
//         control={control}
//         errors={errors}
//       />

//       {/* Product Image */}
//       <Box sx={{ mt: 2 }}>
//         <InputLabel>Product Image</InputLabel>
//         <input type="file" accept="image/*" onChange={handleFileChange} />
//         {errors.image && (
//           <Typography color="error" variant="body2">
//             {errors.image.message}
//           </Typography>
//         )}
//       </Box>

//       {preview && (
//         <Box
//           sx={{
//             mt: 2,
//             border: "1px solid #ccc",
//             borderRadius: 2,
//             p: 1,
//             maxWidth: 200,
//             textAlign: "center",
//           }}
//         >
//           <img
//             src={preview}
//             alt="Preview"
//             style={{ width: "100%", borderRadius: "8px" }}
//           />
//           <Typography variant="body2" mt={1}>
//             Preview
//           </Typography>
//         </Box>
//       )}

//       <Button type="submit" variant="contained" color="primary">
//         {id ? "Update" : "Save"}
//       </Button>
//     </Box>
//   );
// };

// export default AddProduct;



import { useEffect, useContext, useState } from "react";
import { Box, Button, InputLabel, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Dynamicinput from "../../Components/Dynamicinput";
import { toBase64 } from "../../Components/Hooks/Utils/Helper";
import ProductContext from "../../Components/Hooks/Context/product/ProductProvider";


const schema = yup.object().shape({
  title: yup
    .string()
    .required("Product name is required")
    .matches(/^[A-Za-z0-9\s]+$/, "Only letters, numbers & spaces allowed"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be greater than 0")
    .required("Price is required"),
  description: yup
    .string()
    .required("Description is required")
    .min(10, "Description should be at least 10 characters"),
  category: yup.string().required("Category is required"),
});

const AddProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addProduct, updateProduct, products, getProducts } =
    useContext(ProductContext);

  const [preview, setPreview] = useState(null); 

  const {
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      price: "",
      image: null,
    },
  });

  useEffect(() => {
    if (id) {
      if (products.length === 0) {
        getProducts();
      }
      const product = products.find((p) => String(p.id) === String(id));
      if (product) {
        reset(product);
        if (product.image) {
          setPreview(product.image); 
        }
      }
    }
  }, [id, products, reset, getProducts]);

  const onSubmit = async (data) => {
    try {
      let base64img = "";
      if (data.image && data.image instanceof File) {
        base64img = await toBase64(data.image);
      }

      const finalData = {
        title: data.title,
        description: data.description,
        category: data.category,
        price: data.price,
        image: base64img || data.image || null,
      };

      if (id) {
        await updateProduct(id, finalData);
        toast.success("✅ Product Updated Successfully");
      } else {
        await addProduct(finalData);
        toast.success("✅ Product Added Successfully");
      }

      navigate("/admin/product");
    } catch (error) {
      console.error("Error saving product:", error);
      toast.error("Failed to save product");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("image", file, { shouldValidate: true });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        backgroundColor: "#37444dff",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        p: 2,
        borderRadius: 2,
      }}
    >
      <Typography variant="h5" mb={2}>
        {id ? "Update Product" : "Add New Product"}
      </Typography>

      <Dynamicinput
        name="title"
        label="Product Name"
        control={control}
        errors={errors}
      />

      <Dynamicinput
        name="description"
        label="Description"
        control={control}
        errors={errors}
        multiline
        rows={3}
      />

      <Dynamicinput
        name="category"
        label="Category"
        control={control}
        errors={errors}
      />

      <Dynamicinput
        name="price"
        label="Price"
        control={control}
        errors={errors}
      />
      <Box sx={{ mt: 2 }}>
        <InputLabel>Product Image</InputLabel>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {errors.image && (
          <Typography color="error" variant="body2">
            {errors.image.message}
          </Typography>
        )}
      </Box>

      {preview && (
        <Box
          sx={{
            mt: 2,
            border: "1px solid #ccc",
            borderRadius: 2,
            p: 1,
            maxWidth: 200,
            textAlign: "center",
          }}
        >
          <img
            src={preview}
            alt="Preview"
            style={{ width: "100%", borderRadius: "8px" }}
          />
          <Typography variant="body2" mt={1}>
            Preview
          </Typography>
        </Box>
      )}

      <Button type="submit" variant="contained" color="primary">
        {id ? "Update" : "Save"}
      </Button>
    </Box>
  );
};

export default AddProduct;
