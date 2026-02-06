#!/bin/bash

# Check if .env file exists - if not, create it by copying from .env.example
if [ ! -f .env ]; then 
    echo "Creating .env file from .env.example..."
    cp .env.example .env
else
    echo ".env file already exists. Skipping creation."
fi
