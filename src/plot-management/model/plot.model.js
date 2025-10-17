export class Plot {
    constructor(id, name, location, hectares, monitoringStartDate) {
        this.id = id
        this.name = name
        this.location = location
        this.hectares = hectares
        this.monitoringStartDate = monitoringStartDate
    }

    isMonitoringPending() {
        return new Date(this.monitoringStartDate) > new Date()
    }

    formattedHectares() {
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(this.hectares)
    }
}
