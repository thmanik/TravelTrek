import useAllBusData from "../../hooks/useAllBusData";
import Box from "@mui/material/Box";
import { useState } from "react";
import { Link } from "react-router-dom";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import SearchIcon from "@mui/icons-material/Search";
import "./AllBus.css";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Input from "@mui/material/Input";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import axios from "axios";
import Swal from "sweetalert2";
import FilterListIcon from "@mui/icons-material/FilterList";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import { Helmet } from "react-helmet-async";

const DataTable = () => {
    const { allBusData, refetch } = useAllBusData();
    console.log(allBusData);

    const [search, setSearch] = useState("");
    const [anchorEl, setAnchorEl] = useState(null);

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const filteredBus = allBusData.filter(
        (bus) =>
            bus.busName.toLowerCase().includes(search.toLowerCase()) ||
            bus.supervisorName.label.toLowerCase().includes(search.toLowerCase())
    );

    const handleMenuClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuItemClick = () => {
        setAnchorEl(null);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleDeleteClick = async (id) => {
        try {
            const result = await Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!",
            });

            if (result.isConfirmed) {
                await axios.delete(`https://bus-server-ucdk.onrender.com/deletebus/${id}`);
                refetch();
                Swal.fire("Deleted!", "Your file has been deleted.", "success");
            }
        } catch (error) {
            console.error(error);
            Swal.fire("Error!", "An error occurred while deleting the bus.", "error");
        }
    };

    return (
        <>
            <Helmet>
                <title> TravelTrek - All Bus </title>
            </Helmet>
            <Box
                sx={{
                    backgroundColor: "#fff",
                    borderRadius: "3px",
                    overflowX: "auto", 
                }}
                className="md:px-5 py-10 lg:w-11/12 mx-auto"
                style={{ boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
            >
                <Box
                    display="flex"
                    flexDirection={{ xs: "column", md: "row" }}
                    alignItems="center"
                    justifyContent="space-between"
                    marginBottom="20px"
                >
                    <Typography
                        variant="h5"
                        marginBottom="0"
                        textTransform="capitalize"
                        gutterBottom
                    >
                        Remaining all bus
                    </Typography>
                    <Box
                        display="flex"
                        alignItems="center"
                        gap="5px"
                        flexDirection={{ xs: "column", md: "row" }}
                    >
                        <Box position="relative" width={{ xs: "100%", md: "200px" }}>
                            <Input
                                title="search by supervisor name or bus name"
                                type="text"
                                onChange={handleSearch}
                                placeholder="Search..."
                                className="border-b-2 py-1 w-full"
                            />
                            <SearchIcon
                                sx={{
                                    position: "absolute",
                                    top: "10px",
                                    right: "0",
                                    color: "#999",
                                    cursor: "text",
                                }}
                            />
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            justifyContent={{ xs: "flex-start", md: "space-between" }}
                            width="100%"
                            marginTop={{ xs: "10px", md: "0" }}
                        >
                            <Tooltip title="Delete" arrow>
                                <Link to="/dashboard/addbus">
                                    <IconButton>
                                        <AddBoxIcon color="primary" />
                                    </IconButton>
                                </Link>
                            </Tooltip>
                            <Tooltip title="Filter" placement="right" arrow>
                                <div>
                                    <IconButton onClick={handleMenuClick}>
                                        <FilterListIcon color="primary" />
                                    </IconButton>
                                    <Menu
                                        anchorEl={anchorEl}
                                        open={Boolean(anchorEl)}
                                        onClose={handleMenuClose}
                                    >
                                        <MenuItem
                                            onClick={() => handleMenuItemClick("newestToOldest")}
                                        >
                                            Newest to Oldest
                                        </MenuItem>
                                        <Divider />
                                        <MenuItem
                                            onClick={() => handleMenuItemClick("oldestToNewest")}
                                        >
                                            Oldest to Newest
                                        </MenuItem>
                                    </Menu>
                                </div>
                            </Tooltip>
                        </Box>
                    </Box>
                </Box>

                <TableContainer component={Paper} className="w-full">
                    <Table width="100%">
                        <TableHead>
                            <TableRow
                                
                                sx={{
                                    backgroundColor: (theme) => theme.palette.primary.main,
                                    
                                    '& .MuiTableCell-root': {
                                        color: '#ffffff !important',
                                        fontWeight: "bold",
                                    }
                                }}
                            >
                                
                                <TableCell>Serial No</TableCell>
                                <TableCell>Bus Name</TableCell>
                                <TableCell>Departure Time</TableCell>
                                <TableCell>Pickup / Dropping Point</TableCell>
                                <TableCell>Supervisor Name</TableCell>
                                <TableCell>Bus Type</TableCell>
                                <TableCell>Action</TableCell>
                            </TableRow>
                        </TableHead>

                        {filteredBus && filteredBus.length > 0 ? (
                            <TableBody>
                                {filteredBus.map((row) => (
                                    <TableRow key={row._id}>
                                        <TableCell>{row.serialNumber}</TableCell>
                                        <TableCell>{row.busName}</TableCell>
                                        <TableCell>{row.time}</TableCell>
                                        <TableCell>
                                            {row.pickupPoint.label} / {row.droppingPoint.label}
                                        </TableCell>
                                        <TableCell>{row.supervisorName.label}</TableCell>
                                        <TableCell>{row.busType}</TableCell>
                                        <TableCell>
                                            <Tooltip title="Delete">
                                                <IconButton onClick={() => handleDeleteClick(row._id)}>
                                                    <DeleteForeverIcon color="primary" />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        ) : (
                            <Box
                                height="20vh"
                                width="100%"
                                sx={{
                                    color: "#999",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    textAlign: "center",
                                }}
                            >
                                <Typography
                                    variant="h5"
                                    marginBottom="0"
                                    textTransform="capitalize"
                                    gutterBottom
                                >
                                    No Bus Available
                                </Typography>
                            </Box>
                        )}
                    </Table>
                </TableContainer>
            </Box>
        </>
    );
};

export default DataTable;