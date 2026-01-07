export const filterData = (unfilteredData, queryObject) => {
    let filteredData = unfilteredData

    const givenFilters = Object.keys(queryObject)
    const legalFilters = ["industry", "country", "continent", "is_seeking_funding", "has_mvp"]

    for (let filter of givenFilters){
        if (legalFilters.includes(filter)){
            filteredData = filteredData.filter((startup) => {
                if (queryObject[filter].toLowerCase() === "true" || queryObject[filter].toLowerCase() === "false") {
                    return startup[filter] === JSON.parse(queryObject[filter].toLowerCase());
                } else if (filter !== "is_seeking_funding" && filter !== "has_mvp"){
                    return startup[filter].toLowerCase() === queryObject[filter].toLowerCase();
                }
                return true
            });
        } else {
            return null
        }
    }
    return filteredData
}