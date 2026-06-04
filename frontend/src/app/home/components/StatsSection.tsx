const StatsSection = () => {
  return (
   <section className="w-full flex justify-center items-center py-16 bg-[#EFE0D8] border-y border-border-2">
        <div className="w-[70%] flex justify-around align-center">
            <div className="w-[30%] flex flex-col items-center gap-2 text-center ">
              <h3 className="text-4xl font-semibold text-primary ">12403</h3>
              <p className="text-secondary-foreground font-medium uppercase ">
                Failures Shared
              </p>
            </div>
            <div className="w-[30%] flex flex-col items-center gap-2 text-center">
              <h3 className="text-4xl font-semibold text-primary ">69K</h3>
              <p className="text-secondary-foreground font-medium uppercase ">
                Lessons Learned
              </p>
            </div>
            <div className="w-[30%] flex flex-col items-center gap-2 text-center">
              <h3 className="text-4xl font-semibold text-primary ">45K</h3>
              <p className="text-secondary-foreground font-medium uppercase ">
                Developers Growing
              </p>
            </div>
        </div>
      </section>
  )
}

export default StatsSection

// bg-[#EFE0D8]