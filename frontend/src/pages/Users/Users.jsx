import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getUsers,
  deleteUser,
} from "../../services/userService";

import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  TextField,
  MenuItem,
  Avatar,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SearchIcon from "@mui/icons-material/Search";

function Users() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  const [role, setRole] = useState("All");

  useEffect(() => {

    loadUsers();

  }, []);

  const loadUsers = async () => {

    try {

      const data = await getUsers();

      setUsers(data);

    } catch (err) {

      console.log(err);

    }

  };

  const handleDelete = async(id)=>{

      if(!window.confirm("Delete this user?")) return;

      await deleteUser(id);

      loadUsers();

  }

  const filteredUsers = useMemo(()=>{

      return users.filter(user=>{

          const matchName=user.name.toLowerCase().includes(search.toLowerCase());

          const matchRole=role==="All" || user.role===role;

          return matchName && matchRole;

      })

  },[users,search,role]);

  const total=users.length;

  const admins=users.filter(u=>u.role==="admin").length;

  const officers=users.filter(u=>u.role==="officer").length;

  const citizens=users.filter(u=>u.role==="citizen").length;

  return (

<div>

<Typography
variant="h4"
fontWeight="bold"
mb={3}
>

User Management

</Typography>

<Grid container spacing={3} mb={3}>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Total Users</Typography>

<Typography variant="h4">

{total}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Admins</Typography>

<Typography variant="h4">

{admins}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Officers</Typography>

<Typography variant="h4">

{officers}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography>Citizens</Typography>

<Typography variant="h4">

{citizens}

</Typography>

</CardContent>

</Card>

</Grid>

</Grid>

<Grid container spacing={2} mb={3}>

<Grid item xs={12} md={6}>

<TextField

fullWidth

placeholder="Search User"

InputProps={{

startAdornment:<SearchIcon/>

}}

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

</Grid>

<Grid item xs={12} md={3}>

<TextField

select

fullWidth

value={role}

onChange={(e)=>setRole(e.target.value)}

>

<MenuItem value="All">All</MenuItem>

<MenuItem value="admin">Admin</MenuItem>

<MenuItem value="officer">Officer</MenuItem>

<MenuItem value="citizen">Citizen</MenuItem>

</TextField>

</Grid>

<Grid item xs={12} md={3}>

<Button

fullWidth

variant="contained"

startIcon={<PersonAddIcon/>}

onClick={()=>navigate("/users/add")}

>

Add User

</Button>

</Grid>

</Grid>

<TableContainer component={Paper}>

<Table>

<TableHead>

<TableRow>

<TableCell>Avatar</TableCell>

<TableCell>Name</TableCell>

<TableCell>Email</TableCell>

<TableCell>Role</TableCell>

<TableCell>Status</TableCell>

<TableCell align="center">

Actions

</TableCell>

</TableRow>

</TableHead>

<TableBody>

{filteredUsers.map((user)=>(

<TableRow key={user.id} hover>

<TableCell>

<Avatar>

{user.name.charAt(0)}

</Avatar>

</TableCell>

<TableCell>

{user.name}

</TableCell>

<TableCell>

{user.email}

</TableCell>

<TableCell>

<Chip

label={user.role}

color="primary"

/>

</TableCell>

<TableCell>

<Chip

label="Active"

color="success"

/>

</TableCell>

<TableCell align="center">

<IconButton

color="primary"

onClick={()=>navigate(`/users/edit/${user.id}`)}

>

<EditIcon/>

</IconButton>

<IconButton

color="error"

onClick={()=>handleDelete(user.id)}

>

<DeleteIcon/>

</IconButton>

</TableCell>

</TableRow>

))}

</TableBody>

</Table>

</TableContainer>

</div>

  );

}

export default Users;