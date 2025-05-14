const express = require("express");
const route =express.Router();
const BannerController = require("../Controller/BannerController");


route.post("/create", BannerController.BannerSave);
route.get("/alldisplay", BannerController.getAllBanner);






module.exports =route;