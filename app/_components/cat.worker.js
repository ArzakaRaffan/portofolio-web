import { pickMove } from "@/lib/catBrain";

self.onmessage = ({ data: { fen, level } }) => self.postMessage({ fen, san: pickMove(fen, level) });
