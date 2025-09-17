// src/lib/estimation-helpers.js

export const calculateQuantities = (data) => {
    const { rooms, mainWallThickness, partitionWallThickness, excavationWidth, depthBelowGL, plinthHeight, footings, superstructureHeight, openings } = data;

    // Based on the 2-room example (4x6 and 6x6)
    const room1 = rooms[0];
    const room2 = rooms[1];

    // Center-line calculations
    const longWall_c_length = room1.length + room2.length + partitionWallThickness + 2 * (mainWallThickness / 2);
    const shortWall_c_length = room1.width + 2 * (mainWallThickness / 2);
    
    const results = [];

    // --- 1. Earthwork in Excavation ---
    const longWall_exc_L = longWall_c_length + excavationWidth;
    const shortWall_exc_L = shortWall_c_length - excavationWidth;
    const excavation_qty = (2 * longWall_exc_L * excavationWidth * depthBelowGL) + (3 * shortWall_exc_L * excavationWidth * depthBelowGL);
    results.push({
        'Item No.': 1, 'Particulars': 'Earthwork in Excavation',
        'Quantity': excavation_qty.toFixed(2), 'Unit': 'cu m'
    });

    // --- 2. Lime Concrete in Foundation ---
    const concrete_height = 0.3; // Assuming from example
    const concrete_qty = (2 * longWall_exc_L * excavationWidth * concrete_height) + (3 * shortWall_exc_L * excavationWidth * concrete_height);
    results.push({
        'Item No.': 2, 'Particulars': 'Lime Concrete in Foundation',
        'Quantity': concrete_qty.toFixed(2), 'Unit': 'cu m'
    });

    // --- 3. Brickwork in Foundation & Plinth ---
    let totalBrickworkFoundation = 0;
    footings.forEach((footing, i) => {
        const longWall_L = longWall_c_length + footing.width;
        const shortWall_L = shortWall_c_length - footing.width;
        totalBrickworkFoundation += (2 * longWall_L * footing.width * footing.height) + (3 * shortWall_L * footing.width * footing.height);
    });
    // Plinth Wall
    const plinth_width = 0.4; // Assuming
    const longWall_plinth_L = longWall_c_length + plinth_width;
    const shortWall_plinth_L = shortWall_c_length - plinth_width;
    totalBrickworkFoundation += (2 * longWall_plinth_L * plinth_width * plinthHeight) + (3 * shortWall_plinth_L * plinth_width * plinthHeight);
    
    results.push({
        'Item No.': 3, 'Particulars': '1st Class Brickwork in Foundation & Plinth',
        'Quantity': totalBrickworkFoundation.toFixed(2), 'Unit': 'cu m'
    });

    // --- 4. Damp Proof Course ---
    const dpc_qty = (2 * longWall_plinth_L * plinth_width) + (3 * shortWall_plinth_L * plinth_width);
    results.push({
        'Item No.': 4, 'Particulars': '2.5cm DPC',
        'Quantity': dpc_qty.toFixed(2), 'Unit': 'sq m'
    });

    // --- 5. Brickwork in Superstructure ---
    const longWall_super_L = longWall_c_length + mainWallThickness;
    const shortWall_super_L = shortWall_c_length - mainWallThickness;
    let gross_superstructure_qty = (2 * longWall_super_L * mainWallThickness * superstructureHeight) + (3 * shortWall_super_L * mainWallThickness * superstructureHeight);

    // Deductions
    let totalDeduction = 0;
    openings.forEach(op => {
        totalDeduction += op.count * op.width * op.height * mainWallThickness;
    });

    results.push({
        'Item No.': 5, 'Particulars': '1st Class Brickwork in Superstructure (Gross)',
        'Quantity': gross_superstructure_qty.toFixed(2), 'Unit': 'cu m'
    });
    results.push({
        'Item No.': '', 'Particulars': 'Deductions for Openings',
        'Quantity': `-${totalDeduction.toFixed(2)}`, 'Unit': 'cu m'
    });
     results.push({
        'Item No.': '', 'Particulars': 'Net Quantity',
        'Quantity': (gross_superstructure_qty - totalDeduction).toFixed(2), 'Unit': 'cu m'
    });


    return results;
};