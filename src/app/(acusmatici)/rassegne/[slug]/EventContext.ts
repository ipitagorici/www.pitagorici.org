"use client"
import { createContext } from "react";
import { PastEventDetails } from "@/src/app/_types/PastEventDetails";

export const EventContext = createContext<PastEventDetails>({} as PastEventDetails)