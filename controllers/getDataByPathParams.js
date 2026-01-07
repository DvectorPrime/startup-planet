import { filterData } from "../utils/filterData.js"
import { startups } from "../data/data.js"

export const getDataByPathParams = (req, res) => {
    
    const queryObject = {[req.params.field] : req.params.term}

    const filteredData = filterData(startups, queryObject)

    if (filteredData === null) {
        return res.status(400).json({"message" : "Your query params are messed up"})
    } else if (filteredData.length === 0){
        return res.status(400).json({"message" : "Sorry, No startup match your preference"}).status(400)
    } else {
        return res.json(filteredData)
    }
}