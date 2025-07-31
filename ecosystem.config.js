module.exports = {
    apps : [
        {
            name: "fadu-api-dev",
            script: "npm start",
            watch: false,
            env: {
                "PORT": 3001,
                "IP": "146.190.50.58",
                "NODE_ENV": "production",
	    "NODE_OPTIONS": "--max-old-space-size=4096"
            }
        }
    ]
}
