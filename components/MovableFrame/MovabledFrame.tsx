import { Box } from "@mui/material";

export function MovableFrame() {
  const glowColor = "#0e4be4";

  const sides = [
    {
      className: "top",
      position: { top: 0, left: 0 },
      size: { width: "100%", height: "2px" },
      transformOrigin: "right",
      transform: "scaleX(0)",
      delay: ".2s",
      shadow: `0px -2px 10px 3px ${glowColor}, 0px -6px 10px 10px ${glowColor}80`,
    },
    {
      className: "right",
      position: { top: 0, right: 0 },
      size: { width: "2px", height: "100%" },
      transformOrigin: "bottom",
      transform: "scaleY(0)",
      delay: ".4s",
      shadow: `2px 0px 10px 3px ${glowColor}, 6px 0px 10px 10px ${glowColor}80`,
    },
    {
      className: "bottom",
      position: { bottom: 0, right: 0 },
      size: { width: "100%", height: "2px" },
      transformOrigin: "left",
      transform: "scaleX(0)",
      delay: ".6s",
      shadow: `0px 2px 10px 3px ${glowColor}, 0px 6px 10px 10px ${glowColor}80`,
    },
    {
      className: "left",
      position: { bottom: 0, left: 0 },
      size: { width: "2px", height: "100%" },
      transformOrigin: "top",
      transform: "scaleY(0)",
      delay: "0s",
      shadow: `-2px 0px 10px 3px ${glowColor}, -6px 0px 10px 10px ${glowColor}80`,
    },
  ];

  return (
    <>
      {sides.map((side) => (
        <Box
          key={side.className}
          className={side.className}
          sx={{
            position: "absolute",
            ...side.position,
            ...side.size,
            bgcolor: "#ffffff", 
            borderRadius: "20%",
            transform: side.transform,
            transformOrigin: side.transformOrigin,
            transition: "transform .2s linear, box-shadow .3s ease",
            transitionDelay: side.delay,
            boxShadow: side.shadow,
          }}
        />
      ))}
    </>
  );
}