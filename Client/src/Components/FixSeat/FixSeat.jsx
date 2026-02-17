/* eslint-disable no-unused-vars */
import {
  Button,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Box,
  Divider,
} from "@mui/material";
import "./FixSeat.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import useSeats from "../../hooks/useSeats";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";


const FixSeat = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { allSeats } = useSeats();

  const thesis = useLoaderData();

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [confirmedSeats, setConfirmedSeats] = useState([]);

  const [selectedGender, setSelectedGender] = useState("");

  const [reservationData, setReservationData] = useState(null);
  
  
  const [fetchTrigger, setFetchTrigger] = useState(0); 

  const onSubmit = (data, e) => {
    
    const storedata = {
      departureDate: data?.departureDate,
      pickupPoint: data?.pickupPoint,
      droppingPoint: data?.droppingPoint,
      busType: thesis?.busType,
      busId: thesis?._id,
      serialNumber: data?.serialNumber,
      passengersName: data?.passengersName,
      passengersNumber: data?.passengersNumber,
      gender: data?.gender,
      departureTime: thesis.time,
      seatIds: selectedSeats,
    };

    
    if (selectedSeats.length > 0) {
      
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Confirm it!",
      }).then((result) => {
        if (result.isConfirmed) {
          
          fetch("https://bus-server-ucdk.onrender.com/seat-reservation", {
            method: "POST",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify(storedata),
          })
            .then((res) => res.json())
            .then((result) => {
            
              console.log(result);
              if (result.insertedId) {
              
                Swal.fire({
                  title: "Confirmed!",
                  text: "Your Seat has been Booked.",
                  icon: "success",
                });
                
               
                setFetchTrigger(prev => prev + 1); 
                
                e.target.reset();
              }
            });
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          
          setSelectedSeats([]);
        }
      });
    } else {
      
      toast.error("No Seat Selected ..!");
      return;
    }
    

    
    setConfirmedSeats([...confirmedSeats, ...selectedSeats]);

    
    setSelectedSeats([]);
  };

  
  useEffect(() => {
    fetch(`https://bus-server-ucdk.onrender.com/resarvedSeat/${thesis?._id}`)
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          console.error("Error fetching reservation data:", data.error);
        } else {
          setReservationData(data);
        }
      })
      .catch((error) =>
        console.error("Error fetching reservation data:", error)
      );
  }, [thesis?._id, fetchTrigger]); 

  
  const handleSeatClick = (seatId) => {
    
    const isSeatConfirmed = confirmedSeats.includes(seatId);

    
    if (isSeatConfirmed) {
      return;
    }

  
    const isSeatSelected = selectedSeats.includes(seatId);

    
    if (isSeatSelected) {
      setSelectedSeats(selectedSeats.filter((id) => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  return (
    <>
      <Helmet>
        <title> TravelTrek - Fix Seat </title>
      </Helmet>
      <Box className="grid md:grid-cols-2 grid-cols-1 gap-[50px] md:w-10/12 mx-auto my-20">
        <form
          className="w-full sm:ms-0 ms-12 px-2 :"
          onSubmit={handleSubmit(onSubmit)}
          
        >
          <Grid container spacing={2}>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Pickup Point"
                {...register("pickupPoint", { required: true })}
                defaultValue={thesis?.pickupPoint?.value}
              />
              {errors.pickupPoint && (
                <span className="text-red-700">This field is required</span>
              )}
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Dropping Point"
                {...register("droppingPoint", { required: true })}
                defaultValue={thesis?.droppingPoint?.value}
              />
              {errors.droppingPoint && (
                <span className="text-red-700">This field is required</span>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="SL Number"
                // eslint-disable-next-line no-undef
                {...register("serialNumber", { required: true })}
                defaultValue={thesis?.serialNumber}
                required
              />
              {errors.slNumber && (
                <span className="text-red-700">This field is required</span>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Passengers Name"
                {...register("passengersName", { required: true })}
                required
              />
              {errors.passengersName && (
                <span className="text-red-700">This field is required</span>
              )}
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Passengers Number"
                {...register("passengersNumber", { required: true })}
                required
              />
              {errors.passengersNumber && (
                <span className="text-red-700">This field is required</span>
              )}
            </Grid>

            <Grid item xs={12}>
              <RadioGroup
                row
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
              >
                <FormControlLabel
                  control={
                    <Radio {...register("gender", { required: true })} />
                  }
                  label="Male"
                  value="Male"
                />
                <FormControlLabel
                  control={
                    <Radio {...register("gender", { required: true })} />
                  }
                  label="Female"
                  value="Female"
                />
                <FormControlLabel
                  control={
                    <Radio {...register("gender", { required: true })} />
                  }
                  label="Others"
                  value="Others"
                />
              </RadioGroup>

              {errors.gender && (
                <span className="text-red-700">This field is required</span>
              )}
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
              >
                Confirm
              </Button>
            </Grid>
          </Grid>
        </form>
        {/* bus seat======================================> */}

        <div>
          <div className="plane ps-7 py-3 w-full">
            <ol>
              <li>
                <ol className="seats">
                  <li className="frontSiteofBus">
                    <h3 className="font-extrabold">Door</h3>
                  </li>
                  <li className="frontSiteofBus">
                    <img
                      className="steering-wheel"
                      src="https://i.ibb.co.com/PvLYXm51/steeringwheel.png"
                      alt=""
                    />
                  </li>
                </ol>
              </li>

              {/* all seats */}
              <div>
                <ul>
                  {allSeats.map((row) => (
                    <li key={row.row}>
                      <ol className="seats gap-1">
                        {row.seats.map((seat) => {
                          const isSeatSelected = selectedSeats.includes(seat.id);

                          const reservation = Array.isArray(reservationData)
                            ? reservationData.find((r) => r.seatIds?.includes(seat.id))
                            : null;

                          let seatColor = "";
                          let borderRadius="0";
                          let isButtonDisabled = false;
                         const finalBorderRadius = (isSeatSelected || reservation) ? "50%" : "0";
                          if (reservation) {
                            isButtonDisabled = true;
                            
                            
                            switch (reservation.gender) {
                              case "Male":
                                seatColor = "#544bb99a";
                                borderRadius ="50%" ;
                                break;
                              case "Female":
                                seatColor = "#F6B1CE"; 
                                borderRadius ="50%" ;
                                break;
                              case "Others":
                                seatColor = "#2b75768b"; 
                                break;
                              default:
                                seatColor = "#cccccc"; 
                                break;
                            }
                          }

                          // Apply selection color (overrides reserved color while selecting)
                          if (isSeatSelected) {
                            seatColor = "#cccccc"; 
                          }
                          
                          
                          const seatImageStyle = {
                            backgroundColor: seatColor,

                             borderRadius: finalBorderRadius,
                            border: isSeatSelected ? "2px  solid #000" : "none", 
                          };

                          
                          const listItemStyle = {
                            cursor: isButtonDisabled ? "not-allowed" : "pointer",
                          };

                          return (
                            
                            <li
                              key={seat.id}
                              className="seat mb-1"
                              style={listItemStyle}
                              onClick={() =>
                                !isButtonDisabled && handleSeatClick(seat.id)
                              }
                            >
                              <img
                                src={seat.imageSrc}
                                alt=""
                                style={seatImageStyle} // <<< APPLY THE GENDER-BASED STYLE HERE
                              />
                            </li>
                          );
                        })}
                      </ol>
                    </li>
                  ))}
                </ul>
              </div>
            </ol>

            <Divider fullWidth />
            <Box
              textAlign="center"
              className="demoseat"
              display="flex"
              alignItems="center"
              justifyContent="center"
              marginTop="35px"
              marginBottom="20px"
              gap="15px"
              flexWrap="wrap" 
            >
              <h5 className="font-bold text-[#143f40] w-full text-center">Seat Indicator</h5>
              
              {/* available seat */}
              <Box className="flex flex-col items-center w-1/4 sm:w-1/5 md:w-1/6">
                <img
                  style={{ borderRadius: "45%" }}
                  src="https://i.ibb.co.com/m57QzfzM/seat.png"
                  alt=""
                />
                <p>available</p>
              </Box>

              {/* when this seat is for female */}
              <Box className="flex flex-col items-center w-1/4 sm:w-1/5 md:w-1/6">
                <img
                  style={{
                    backgroundColor: "#F6B1CE",
                    borderRadius: "45%",
                  }}
                  src="https://i.ibb.co.com/m57QzfzM/seat.png"
                  alt=""
                />
                <p>Female</p>
              </Box>

              {/* when this seat is for male */}
              <Box className="flex flex-col items-center w-1/4 sm:w-1/5 md:w-1/6">
                <img
                  style={{
                    backgroundColor: "#544bb99a",
                    borderRadius: "45%",
                  }}
                  src="https://i.ibb.co.com/m57QzfzM/seat.png"
                  alt=""
                />
                <p>Male</p>
              </Box>

              {/* when this seat is for others */}
              <Box className="flex flex-col items-center w-1/4 sm:w-1/5 md:w-1/6">
                <img
                  style={{
                    backgroundColor: "#2b75768b",
                    borderRadius: "45%",
                  }}
                  src="https://i.ibb.co.com/m57QzfzM/seat.png"
                  alt=""
                />
                <p>Others</p>
              </Box>
            </Box>
          </div>
        </div>


        <ToastContainer />
      </Box>
    </>
  );
};

export default FixSeat;