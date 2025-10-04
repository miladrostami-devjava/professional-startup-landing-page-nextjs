"use client";

import Card from "./Card";

const Download = () => {
    return (
        <section className="py-20 mt-20 dark:bg-gray-950">
            {/* Heading */}
            <div className="sm:w-3/4 lg:w-5/12 mx-auto px-2">
                <h1 className="text-3xl text-center text-template-blue">
                    Download the template
                </h1>
                <p className="text-center text-template-grey mt-4">
                    We have got your company's landing page one click away.
                </p>
            </div>

            {/* Cards */}

            <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
                <Card
                    title="Use on Windows"
                    desc="Windows 10/8/7/XP"
                    imgURL="/img/logo-windows.svg"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on Apple"
                    desc="macOS/ OS X"
                    imgURL="/img/logo-apple.svg"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on Linux"
                    desc="Ubuntu/ Debian"
                    imgURL="/img/logo-linux.svg"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on Android"
                    desc="Andorid/ Mobile"
                    imgURL="/img/logo-android.svg"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on IOS"
                    desc="IOS/ Mobile"
                    imgURL="/img/logo-ios.png"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on Oralce"
                    desc="Oracle company/ Enterprise"
                    imgURL="/img/logo-oracle.png"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on PlayStatin"
                    desc="PlayStatin/ Game"
                    imgURL="/img/logo-playstation.png"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on Sony"
                    desc="Sony/ Mobile"
                    imgURL="/img/logo-sony.png"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
                <Card
                    title="Use on Sumsung"
                    desc="Sumsung/ Mobile"
                    imgURL="/img/logo-sumsung.png"
                    btnContent="Fork the template"
                    btnURL="https://github.com/miladrostami-devjava"
                />
            </div>
        </section>
    );
};

export default Download;
